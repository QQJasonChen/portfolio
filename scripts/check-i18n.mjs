#!/usr/bin/env node
/* 翻譯健檢：抓「漏翻」與「英文改了但翻譯沒跟上」。
 *
 * 為什麼需要這個：i18n 的失敗模式不是壞掉，是**悄悄過期**。改一句英文，
 * 中日版還是顯示舊說法，頁面不會報錯，你也不會發現——直到有人拿翻譯版
 * 問你一個你半年前就改掉的說法。所以每條翻譯都記下它翻譯當下英文的雜湊。
 *
 *   node scripts/check-i18n.mjs                檢查，有問題回傳 exit 1
 *   node scripts/check-i18n.mjs --write-source 把目前英文的雜湊寫回各語言檔
 *                                              （**確認翻譯已經跟上**才跑）
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { collect, hashOf } from './i18n-keys.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = ['zh', 'ja'];
const read = p => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));

const en = read('products.json');
const enStrings = collect(en);
const enUi = read('i18n/en.json')._ui;
const write = process.argv.includes('--write-source');

let bad = 0;

for (const lang of LANGS) {
  const path = `i18n/${lang}.json`;
  const t = read(path);
  const tStrings = collect(t);
  const src = t._source || {};

  const missing = [], stale = [], orphan = [];
  for (const [k, enText] of enStrings) {
    const h = hashOf(enText);
    if (!tStrings.has(k)) { missing.push(k); continue; }
    if (src[k] && src[k] !== h) stale.push(k);
  }
  for (const k of tStrings.keys()) if (!enStrings.has(k)) orphan.push(k);

  // 介面字串：只比對鍵，不比對內容
  const uiMissing = Object.keys(enUi).filter(k => !(k in (t._ui || {})));
  const uiExtra = Object.keys(t._ui || {}).filter(k => !(k in enUi));

  const problems = missing.length + stale.length + orphan.length + uiMissing.length + uiExtra.length;
  const cover = enStrings.size ? Math.round((enStrings.size - missing.length) / enStrings.size * 100) : 100;

  console.log(`\n${lang.toUpperCase()}  內容覆蓋 ${cover}%  (${enStrings.size - missing.length}/${enStrings.size})`);
  const show = (label, arr) => {
    if (!arr.length) return;
    console.log(`  ${label} ${arr.length}：`);
    for (const k of arr.slice(0, 12)) console.log(`    · ${k}`);
    if (arr.length > 12) console.log(`    … 另外 ${arr.length - 12} 條`);
  };
  show('⚠️  漏翻（會退回英文）', missing);
  show('🔴 過期（英文已改，翻譯是舊的）', stale);
  show('❓ 多餘的鍵（英文沒有，可能打錯）', orphan);
  show('⚠️  介面字串漏翻', uiMissing);
  show('❓ 介面多餘的鍵', uiExtra);
  if (!problems) console.log('  ✅ 沒問題');
  if (stale.length || orphan.length || uiMissing.length || uiExtra.length) bad = 1;

  if (write) {
    t._source = Object.fromEntries(
      [...enStrings].filter(([k]) => tStrings.has(k)).map(([k, v]) => [k, hashOf(v)]));
    writeFileSync(join(ROOT, path), JSON.stringify(t, null, 2) + '\n');
    console.log(`  ↳ 已寫入 ${Object.keys(t._source).length} 筆 _source 雜湊`);
  }
}

if (write) { console.log('\n_source 已更新。'); process.exit(0); }
process.exit(bad);
