#!/usr/bin/env node
/* 定義「products.json 裡哪些字該翻譯」——這份清單是 i18n 的單一真相來源。
 *
 * 刻意不翻的：id / href / cover / gallery / video（結構與資產）、
 * 產品與小專案的 name（品牌名，三語一致才找得到）、
 * stats[].value（數字本身）、approach[].n（編號）、底線開頭的 meta 欄位。
 *
 * 用法：
 *   node scripts/i18n-keys.mjs            列出所有可翻譯鍵與英文原文
 *   node scripts/i18n-keys.mjs --hash     只列鍵與內容雜湊（給 check-i18n 用）
 *   node scripts/i18n-keys.mjs --json     輸出 {key: englishText}
 */
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// 每個項目：[路徑, 該節點下要翻的欄位]。'*' = 陣列每一個元素都是字串。
const FIELDS = {
  owner: ['role', 'headline', 'blurb', 'why'],
  'stats[]': ['label'],
  // products[].stack[] 不在必翻清單：那是 TypeScript／React／SwiftUI 這類技術專有
  // 名詞，三語一致才看得懂。翻譯檔仍可覆寫（合併是逐索引的），只是不強制。
  // clientwork 的 stack 反而要翻——那裡寫的是「角色權限設計」這種描述性短語。
  'products[]': ['subtitle', 'status', 'tagline', 'role', 'problem', 'what',
                 'hard', 'business', 'impact', 'journey', 'roleShort',
                 'highlights[]'],
  'products[].links[]': ['label'],
  clientwork: ['kicker', 'note'],
  'clientwork.items[]': ['name', 'client', 'subtitle', 'status', 'tagline', 'role',
                         'problem', 'what', 'hard', 'impact',
                         'highlights[]', 'stack[]'],
  'approach[]': ['title', 'body', 'evidence'],
  casestudy: ['kicker', 'title', 'blurb', 'cta'],
  also: ['kicker', 'note'],
  'also.items[]': ['what'],
  how: ['kicker', 'note', 'steps[]'],
};

export function collect(data) {
  const out = new Map();
  const add = (k, v) => { if (typeof v === 'string' && v.trim()) out.set(k, v); };

  const atPath = (obj, path) => path.split('.').reduce((o, seg) => o?.[seg.replace('[]', '')], obj);

  for (const [path, fields] of Object.entries(FIELDS)) {
    const isList = path.endsWith('[]');
    const node = atPath(data, path);
    if (!node) continue;
    const rows = isList ? (Array.isArray(node) ? node.map((v, i) => [`${path.slice(0, -2)}.${i}`, v]) : [])
                        : [[path, node]];

    for (const [base, item] of rows) {
      // products[].links[] 這種兩層陣列：base 是 products.N，還要再展開 links
      if (path.includes('].')) continue;
      for (const f of fields) {
        if (f.endsWith('[]')) {
          const name = f.slice(0, -2);
          (item[name] || []).forEach((s, i) => add(`${base}.${name}.${i}`, s));
        } else add(`${base}.${f}`, item[f]);
      }
    }
  }
  // 兩層：products[].links[].label
  (data.products || []).forEach((p, pi) =>
    (p.links || []).forEach((l, li) => add(`products.${pi}.links.${li}.label`, l.label)));

  return out;
}

export const hashOf = s => createHash('sha256').update(s).digest('hex').slice(0, 10);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const data = JSON.parse(readFileSync(join(ROOT, 'products.json'), 'utf8'));
  const map = collect(data);
  const mode = process.argv[2];
  if (mode === '--json') {
    console.log(JSON.stringify(Object.fromEntries(map), null, 2));
  } else if (mode === '--hash') {
    for (const [k, v] of map) console.log(`${hashOf(v)}  ${k}`);
  } else {
    for (const [k, v] of map) console.log(`${k}\n  ${v}\n`);
    console.error(`\n${map.size} 個可翻譯字串。`);
  }
}
