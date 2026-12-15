(() => {
  'use strict';
  const creator=document.body.dataset.edition==='creator';
  const copy={
    en:{skip:'Skip to portfolio',tag:'Semiconductor engineering',ctag:'Engineering & studio notes',map:'Island',tree:'Skill tree',nav1:'Project map',nav2:"Project memory",nav3:'Other work',nav4:'Studio',hero:['From field support','to project lead.'],chero:['From the fab','to the studio.'],intro:"I moved from technical support in Japan to D&E imaging in the Netherlands. In CS NPI, I now work with local teams and lead engineering projects.",cintro:"From technical support in Japan to D&E imaging, I now lead CS NPI projects with local teams. On YouTube I teach people to use digital tools.",cta:"Try a handover",ccta:'Visit my studio',secondary:'Career history',start:"ASML · SEMICONDUCTOR ENGINEERING",cstart:'LITHOGRAPHY / NPI + PUBLIC TEACHING',maps:'Work Island',drag:'Drag to rotate. Select a building.',rot:['Rotate left','Rotate right','Reset view','Zoom in','Zoom out'],fallback:'Use the skill tree to explore each project.',trunk:'Semiconductor engineering',branches:['Engineering integration','Workflow adoption','Product decisions'],caseTitle:'Project fieldnote',w:'Decision & work',proof:'Evidence',close:'Close project',time:'ASML · THE NETHERLANDS',tTitle:'How my role at ASML evolved',tLead:"In Customer Support, I work with local teams on new product introductions (CS NPI).",years:['2021','2023','2026'],roles:['Design Engineer · D&E Imaging','Project Integrator','Project Integrator + Project Lead'],dates:["I worked on imaging design and engineering analysis.","I coordinated engineering projects across disciplines.","I took on project leadership alongside my integration work."],added:'Added responsibility',flag:"Shared project memory · Fictional library",fh:"A handover without inbox access",fb:"The next owner sees approved notes, never private messages.",index:'INDEPENDENT PROJECTS',prTitle:'Who checks the work?',prLead:'For an education team, the question was who should approve an AI draft. For a podcast listener, it was how to tell when a download was incomplete.',notion:'TEAM WORKFLOW',market:'TINGZHAI · OFFLINE RELIABILITY',product:'TingZhai podcast player and transcript views',cases:'Try the client workflows',studio:'PUBLIC STUDIO / YOUTUBER',splay:'Play on YouTube',channel:'Browse the channel',studioLabel:'On camera',by:'Qing-Qi Chen',back:'Back to the island',links:'Project links',contact:'Contact',music:'Open project',from:'Select a branch to see the work.',treeNames:['Coordinate engineering work','Trace a decision','Keep human review','Return useful feedback','Test product demand','Design for listening'],mapName:['Wafer Works','Memory Lab','Course Atelier','Feedback School','Language Harbor','Podcast Lighthouse'],diagram:'Map of fictional landmarks representing projects',details:'Explore the decision and evidence for this project.',watch:'Watch the case',pilot:"DEMO",visited:'Current landmark',label:'FIELD GUIDE',sample:'A public example',jump:'Jump to project',profile:'Project Integrator at ASML',returnTo:'Back to map'},
    zh:{skip:'跳至作品集',tag:'半導體工程',ctag:'工程與創作手記',map:'作品島',tree:'技能樹',nav1:'島嶼地圖',nav2:"專案記憶",nav3:'精選實作',nav4:'攝影棚',hero:['從現場支援，','到帶領專案。'],chero:['從微影現場，','到鏡頭前。'],intro:"我在日本做技術支援，到荷蘭後轉做 D&E 成像設計。現在我在 CS NPI 與在地團隊合作，負責整合與帶領專案。",cintro:"從日本技術支援到 D&E 成像設計，現在我在 CS NPI 與在地團隊一起帶專案。工作之外，我在 YouTube 分享數位工具的用法。",cta:"試著接手專案",ccta:'進我的攝影棚',secondary:'看我的工程歷程',start:"ASML · 半導體工程",cstart:'微影設備／新產品導入 × 公開教學',maps:'作品之島',drag:'拖曳轉動，點建築看專案。',rot:['向左轉','向右轉','還原視角','放大','縮小'],fallback:'你也可以從技能樹探索全部專案。',trunk:'半導體工程',branches:['工程整合','工作流程導入','產品決策'],caseTitle:'專案筆記',w:'我做的決定與工作',proof:'看得到的證據',close:'關閉專案',time:'ASML · 荷蘭',tTitle:'我在 ASML 的角色如何改變',tLead:"我在客戶支援部門與在地團隊合作，負責新產品導入（CS NPI）。",years:['2021','2023','2026 年'],roles:['D&E 成像設計工程師','專案整合工程師','專案整合工程師，兼任專案負責人'],dates:["從事成像設計與工程分析。","協調跨領域工程專案。","持續負責專案整合，同時兼任專案負責人。"],added:'新增職責',flag:"專案記憶 · 虛構圖書館",fh:"不開同事的信箱，怎麼交接？",fb:"接手的人只看得到核准分享的紀錄，不能讀取私人對話。",index:'獨立作品',prTitle:'最後一步，誰來確認？',prLead:'教育團隊要決定由誰核准 AI 草稿。聽 Podcast 的人，則需要知道下載的內容是不是齊全。',notion:'團隊流程',market:'聽摘・離線收聽',product:'聽摘的 Podcast 播放器與逐字稿畫面',cases:'試走教育客戶的工作流程',studio:'公開攝影棚／YOUTUBER',splay:'到 YouTube 看這支影片',channel:'看我的頻道',studioLabel:'鏡頭前的我',by:'Qing-Qi Chen',back:'回到島嶼',links:'作品連結',contact:'聯絡',music:'打開作品',from:'沿著分支點選一項能力，就能看到對應作品。',treeNames:['協調工程專案','回查決策依據','保留人工審稿','交回有用的回饋','測試產品需求','為收聽情境設計'],mapName:['晶圓工坊','專案記憶館','教材工作室','回饋學堂','語言港口','聽摘燈塔'],diagram:'以虛構島嶼地標代表真實專案',details:'查看實際判斷與作品證據。',watch:'看作品',pilot:"示範",visited:'目前地標',label:'島嶼手冊',sample:'一個公開作品',jump:'前往專案',profile:'ASML 專案整合',returnTo:'回到地圖'},
    ja:{skip:'作品集へ',tag:'エンジニアのフィールドノート',ctag:'技術と制作のフィールドノート',map:'仕事の島',tree:'スキルツリー',nav1:'島の地図',nav2:"共有メモ",nav3:'主な取り組み',nav4:'スタジオ',hero:['露光装置の現場から、','次の案件へ。'],chero:['露光装置の現場から、','カメラの前へ。'],intro:"日本での技術サポート、オランダでの結像設計（D&E）を経て、現在は CS NPI で現地チームと連携し、プロジェクトを率いています。",cintro:"日本での技術サポートと結像設計（D&E）を経て、現在は CS NPI で現地チームと案件を推進しています。YouTube ではデジタルツールの使い方を紹介しています。",cta:"引き継ぎを試す",ccta:'スタジオを見る',secondary:'技術者としての歩み',start:"ASML · 半導体エンジニアリング",cstart:'露光装置／新製品導入 × 情報発信',maps:'仕事の島',drag:'ドラッグで回転。建物を選ぶと事例が開きます。',rot:['左に回転','右に回転','視点を戻す','拡大','縮小'],fallback:'スキルツリーからも各事例を確認できます。',trunk:'半導体エンジニアリング',branches:['開発部門間の調整','業務フロー導入','製品の意思決定'],caseTitle:'事例ノート',w:'担当と判断',proof:'結果と根拠',close:'事例を閉じる',time:'エンジニアとしての歩み',tTitle:'ASMLでの役割の変化',tLead:"現在はカスタマーサポート部門で現地チームと新製品導入（CS NPI）に取り組んでいます。",years:['2021年','2023年','2026年'],roles:['結像設計','プロジェクト統合','プロジェクト統合と案件リード'],dates:["結像設計と技術分析を担当しました。","分野をまたぐ技術プロジェクトの調整を担当しました。","プロジェクト統合に加え、案件のリードも担当しています。"],added:'新たに兼務',flag:"プロジェクトの共有メモ · 架空の図書館",fh:"受信箱を共有せずに引き継ぐ",fb:"次の担当者に渡すのは、共有が承認されたメモだけです。",index:'現場の外での実践',prTitle:'チームと製品で試したこと',prLead:'チームには引き継いだ後も使える仕組みを。個人の製品では、学習者が使い続けたいと思える体験を考えています。',notion:'チームの業務フロー',market:'製品の判断',product:'WoordjesとTangoの実際の画面',cases:'教育チームの事例を体験する',studio:'公開スタジオ／YOUTUBER',splay:'YouTubeでこの動画を見る',channel:'チャンネルを見る',studioLabel:'カメラの前で',by:'Qing-Qi Chen',back:'島に戻る',links:'作品リンク',contact:'連絡',music:'作品を開く',from:'スキルを選ぶと対応する事例に進みます。',treeNames:['技術案件を調整','判断の根拠を探す','人による承認','講評を返す','製品需要を検証','聴く場面から設計'],mapName:['ウェハ工房','共有メモの館','教材アトリエ','講評の学び舎','語学の港','聴く灯台'],diagram:'架空の島の建物で各プロジェクトを表す地図',details:'判断と成果を事例で確認できます。',watch:'作品を見る',pilot:"デモ",visited:'現在の地点',label:'島のガイド',sample:'公開している一例',jump:'事例へ',profile:'ASML プロジェクト統合',returnTo:'地図に戻る'}
  };
  const ids=['fab','memory','studio','school','apps','audio'], $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  // Stations on the same road, not stages of a single client engagement.
  const walks={
    en:{title:'Follow the copper trail',stops:['Fab floor','Memory','Course team','Feedback','Language apps','Listening'],next:['A project changes hands. Where can the new owner find the reason behind a decision?','Who checks an AI draft before it becomes a lesson?','What changes when the person waiting for feedback is a learner, not an editor?','What if there is no instructor to tell the learner what to practise next?','A learner can tap a screen. How do you save an idea when your hands are busy?','Back at the fab, what would make the next person’s job easier?'],forward:'Walk to',public:'Side trip: see how I teach Notion on camera'},
    zh:{title:'沿著島上的銅線走',stops:['微影現場','專案記憶','教材審稿','作業回饋','語言 App','聽摘'],next:['專案換人接手了，他要去哪裡找回當初做決定的理由？','AI 草擬的教材，要由誰把關？','如果等回饋的不是編輯，而是交作業的學員呢？','沒有老師在旁邊，怎麼讓學習者知道下一步可以練什麼？','練單字時可以點螢幕；雙手沒空時，又怎麼記下剛聽到的想法？','回到微影現場：怎麼做，能讓下一個接手的人容易一點？'],forward:'走到',public:'支線：看我怎麼在鏡頭前教 Notion'},
    ja:{title:'銅色の道をたどる',stops:['露光装置','共有メモ','教材の編集','課題の講評','語学アプリ','音声メモ'],next:['案件の担当が変わったとき、後任は判断の理由をどこで確かめられる？','AI の下書きを教材にする前に、誰が確認する？','講評を待つ相手が編集者ではなく、課題を出した受講者だったら？','先生がそばにいなくても、次に何を練習すればいいか分かるだろうか。','単語の練習では画面をタップできる。両手がふさがっているときは、聞いた言葉をどう残す？','再び露光装置の現場へ。次に担当する人が困らないために、何を残そうか。'],forward:'次の地点：',public:'寄り道：Notionの使い方を動画で伝える'}
  };
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const params=new URLSearchParams(location.search);let lang=Object.hasOwn(copy,params.get('lang'))?params.get('lang'):'en',selected=ids.includes(params.get('place'))?params.get('place'):null,tree=false,cam,shut,locs={};
  const t=()=>copy[lang], s=()=>window.EditionStories[lang];
  const btn=(id,txt)=>'<button type="button" data-place="'+id+'">'+esc(txt)+'</button>';
  const link=(href,txt,cls='textlink')=>href&&txt?'<a class="'+cls+'" href="'+esc(href)+'">'+esc(txt)+'</a>':'';
  function persist(){try{const u=new URL(location.href);u.searchParams.set('lang',lang);selected?u.searchParams.set('place',selected):u.searchParams.delete('place');history.replaceState(null,'',u.href)}catch{}}
  function focusAt(n){n.focus({preventScroll:true});n.scrollIntoView({block:'nearest',behavior:'instant'})}
  function pins(f=locs){locs=f||{};$$('.mapPin').forEach(b=>{const p=locs[b.dataset.place];if(p){b.hidden=false;b.style.left=p.x+'px';b.style.top=p.y+'px'}else b.hidden=true})}
  function mode(){const T=t();$('#chartStage').hidden=tree;$('#skillPanel').hidden=!tree;$('#controls').hidden=tree||!cam;$('#mapToggle').setAttribute('aria-pressed',String(!tree));$('#treeToggle').setAttribute('aria-pressed',String(tree));$('#mapHint').textContent=tree?T.from:!cam?T.fallback:T.drag}
  function place(id,focus=true){selected=id;const T=t(),d=s().stops[id];const el=$('#note');el.hidden=false;el.innerHTML='<div class="noteTop"><p class="ey">'+esc(T.caseTitle)+'</p><button id="closeNote" aria-label="'+esc(T.close)+'">×</button></div><h3 tabindex="-1">'+esc(d.name)+'</h3><span class="noteSkill">'+esc(d.skill)+'</span><div class="noteBody"><div><h4>'+esc(T.w)+'</h4><p>'+esc(d.decision)+'</p></div><div><h4>'+esc(T.proof)+'</h4><p>'+esc(d.evidence)+'</p></div></div>'+link(d.href,d.cta);
    if($('#products')&&(id==='apps'||id==='audio')){
      const jump=document.createElement('a');
      jump.href='#products';
      jump.className='pd-note';
      jump.textContent=lang==='en'?'Try the interactive demo →':'試做互動範例 →';
      jump.onclick=()=>$('#products [data-product="'+(id==='audio'?'tingzhai':'tango')+'"]').click();
      el.append(jump);
    }
    el.querySelector('#closeNote').onclick=()=>{el.hidden=true;cam?.select(null);selected=null;persist();$$('[data-place]').forEach(x=>x.removeAttribute('aria-current'));const n=$(tree?'#skillPanel [data-place="'+id+'"]':'.mapPin[data-place="'+id+'"]');if(n&&!n.hidden)focusAt(n);else focusAt($('#treeToggle'))};
    const w=walks[lang],idx=ids.indexOf(id),ni=(idx+1)%ids.length;
    el.insertAdjacentHTML('beforeend','<aside class="walkOn"><p>'+esc(w.next[idx])+'</p><button type="button" class="walkStep" data-walk-next="'+ids[ni]+'">'+esc(w.forward)+' '+esc(w.stops[ni])+'</button>'+((creator&&['studio','school','audio'].includes(id))?link('#studio',w.public,'walkBranch'):'')+'</aside>');
    el.querySelector('[data-walk-next]').onclick=()=>place(ids[ni]);
    cam?.select(id);$$('[data-place]').forEach(x=>{if(x.dataset.place===id)x.setAttribute('aria-current','location');else x.removeAttribute('aria-current')});persist();if(focus)focusAt(el.querySelector('h3'))}
  function film(){const T=t(),d=s().creator;return '<section id="studio" class="broadcast"><a class="frameArt" href="'+esc(d.href)+'" aria-label="'+esc(d.cta||T.splay)+'"><div class="cameraFrame"><img class="studioPortrait" src="editions/qq-studio.jpg" loading="lazy" alt="QQ"><div class="filmSlate"><span>QQ LIFE</span><strong>Notion AI</strong><span class="playGlyph" aria-hidden="true">▶</span></div></div></a><div><p class="ey">'+T.studio+'</p><h2>'+esc(d.heading)+'</h2><p>'+esc(d.body)+'</p><p class="fact">'+esc(d.proof)+'</p><div class="actions">'+link(d.href,d.cta||T.splay,'primary')+link(d.channel,T.channel)+'</div></div></section>'}
  // The earlier roles and the overlapping Dutch responsibilities are different timelines.
  const background={
    en:{
      label:'Earlier experience',heading:'Taiwan & Japan',education:'National Taiwan University',
      degrees:['M.S. in Photonics and Optoelectronics, 2014','B.S. in Engineering Science (Opto-mechatronics), 2012'],
      jobs:[
        ['Sep 2014 – Jan 2016','KLA','Hsinchu, Taiwan','Applications Engineer','I introduced inspection technology at a customer site and trained process and R&D engineers to use it.'],
        ['Nov 2016 – Dec 2017','Toshiba','Kawasaki, Japan','Quality Control Engineer','I used lock-in infrared thermography to locate electrical failures in power semiconductor devices.'],
        ['Jan 2018 – Jul 2021','ASML','Yokkaichi, Japan','Technical Support Engineer','I provided technical support in Japan and worked in Japanese with local engineering colleagues.']
      ]
    },
    zh:{
      label:'早期經歷',heading:'台灣與日本',education:'國立臺灣大學',
      degrees:['光電工程碩士，2014','工程科學學士（光機電），2012'],
      jobs:[
        ['2014/09 – 2016/01','KLA','台灣・新竹','應用工程師','在客戶現場導入檢測技術，並教研發與製程工程師如何使用。'],
        ['2016/11 – 2017/12','Toshiba','日本・川崎','品質管制工程師','用鎖相紅外熱影像分析功率半導體元件，找出電性失效的位置。'],
        ['2018/01 – 2021/07','ASML','日本・四日市','技術支援工程師','在日本擔任技術支援工程師，以日文和當地同事協作。']
      ]
    }
  };
  function earlierWork(){
    const bio=background[lang];
    if(!bio)return '';
    return `<section class="background" aria-labelledby="earlier-heading">
      <header><p class="ey">${esc(bio.label)}</p><h3 id="earlier-heading">${esc(bio.heading)}</h3></header>
      <div class="history">${bio.jobs.map(([dates,company,location,role,work])=>`
        <article>
          <p class="period">${esc(dates)}</p>
          <h4>${esc(company)} <span>${esc(location)}</span></h4>
          <strong>${esc(role)}</strong><p>${esc(work)}</p>
        </article>`).join('')}</div>
      <footer><strong>${esc(bio.education)}</strong>${bio.degrees.map(d=>`<span>${esc(d)}</span>`).join('')}</footer>
    </section>`;
  }
  // A self-contained exercise using fictional records.
  const exercise={
    en:{
      label:'Try a diagnostic example',scope:'Fictional support notes',
      title:'Would you close this issue?',
      situation:'A note says “Fixed by the update.” Do the reports support that conclusion?',
      log:['Alert recorded. Cause unknown.','Update installed. Two checks showed no alert.','The same alert returned. No further changes were recorded.'],
      toggle:['Reveal the next report','Back to the first report'],handover:'Assessment',
      decision:['Two clear checks do not prove a fix.','The alert returned. Keep the issue open.'],
      checks:[
        ['Observed','No alert in the two checks after the update.','The symptom returned after two clear checks.'],
        ['Unknown','Whether the update caused the change.','What caused the repeat alert, and whether the update had any effect.'],
        ['Next step','Agree on a test before closing the case.','Compare the reports and repeat the check.']
      ],
      rule:'A missing symptom is not proof of a fix.'
    },
    zh:{
      label:'試看診斷案例',scope:'虛構的支援紀錄',
      title:'你會把這個問題結案嗎？',
      situation:'筆記寫著「更新後已修復」。紀錄足以支持這個結論嗎？',
      log:['出現警示，原因不明。','更新完成，連續兩次檢查都沒有警示。','同一個警示再度出現，期間沒有其他變更紀錄。'],
      toggle:['查看下一筆紀錄','回到上一筆紀錄'],handover:'我的判斷',
      decision:['兩次沒看到警示，還不能證明已修復。','警示又出現了，先不結案。'],
      checks:[
        ['已確認','更新後檢查了兩次，都沒看到警示。','連續兩次檢查都正常，之後警示再次出現。'],
        ['待釐清','警示消失是否跟這次更新有關？','警示為什麼反覆出現？這次更新是否有影響？'],
        ['下一步','結案前，先定義怎麼驗證修復。','比對紀錄，重新驗證。']
      ],
      rule:'症狀暫時消失，不代表問題已解決。'
    }
  };
  let reportExpanded=false;
  function handoverExercise(){
    const x=exercise[lang];
    if(!x)return '';
    return `<details id="evidence"${location.hash==='#evidence'?' open':''}>
      <summary>${esc(x.label)}</summary>
      <article class="evidence" aria-labelledby="evidence-title">
      <header><span class="ey">${esc(x.scope)}</span></header>
      <div class="evidence-grid">
        <div class="log-sheet">
          <h3 id="evidence-title">${esc(x.title)}</h3>
          <p>${esc(x.situation)}</p>
          <ol class="case-log">
            <li><time>09:10</time><span>${esc(x.log[0])}</span></li>
            <li><time>10:20</time><span>${esc(x.log[1])}</span></li>
            <li id="next-report" hidden><time>14:35</time><span>${esc(x.log[2])}</span></li>
          </ol>
          <button type="button" class="reveal-note" aria-controls="next-report evidence-reading" aria-expanded="false"></button>
        </div>
        <div class="case-reading" id="evidence-reading" aria-live="polite" aria-atomic="true"></div>
      </div>
    </article></details>`;
  }
  function bindExercise(){
    const reveal=$('.reveal-note'), x=exercise[lang];
    if(!reveal)return;
    const render=()=>{
      const i=Number(reportExpanded);
      reveal.setAttribute('aria-expanded',String(reportExpanded));
      reveal.innerHTML=`${esc(x.toggle[i])} <span aria-hidden="true">${reportExpanded?'↶':'→'}</span>`;
      $('#next-report').hidden=!reportExpanded;
      $('#evidence-reading').innerHTML=`
        <p class="ey">${esc(x.handover)} · ${reportExpanded?'14:35':'10:20'}</p>
        <h4>${esc(x.decision[i])}</h4>
        <dl>${x.checks.map(row=>`<div><dt>${esc(row[0])}</dt><dd>${esc(row[i+1])}</dd></div>`).join('')}</dl>
        <p class="reason-line">${esc(x.rule)}</p>`;
    };
    reveal.onclick=()=>{reportExpanded=!reportExpanded;render()};
    render();
  }
  function build(){
    const previousDemo=$('#assistant-demo');
    const T=t(),D=s(),held=document.activeElement?.dataset?.lang,retained=cam&&$('#ocean');if(typeof shut==='function')shut();
    document.documentElement.lang={en:'en',zh:'zh-Hant',ja:'ja'}[lang];document.title=lang==='en'?'Qing-Qi Chen | Semiconductor engineering and independent AI projects':lang==='zh'?'Qing-Qi Chen｜半導體工程與個人 AI 作品':(creator?T.chero:T.hero).join('')+' | Qing-Qi Chen';
    $('#skip').textContent=T.skip;
    const scan={en:{career:'2021 Imaging design · 2023 Project integration · 2026 Project leadership',notice:"Interactive simulation with fictional records. No company data or live AI."},zh:{career:'2021 成像設計 · 2023 專案整合 · 2026 兼任專案負責人',notice:"互動模擬使用虛構紀錄，不含公司資料，也不會呼叫 AI。"},ja:{career:'2021年 結像設計 · 2023年 プロジェクト統合 · 2026年 案件リードを兼務',notice:"架空のメモのみを使います。勤務先のデータやリアルタイムの AI は使いません。"}}[lang];
    const demoEnabled=!creator&&lang!=='ja';
    $('#mast').innerHTML='<div class="wrap bar"><a class="brand" href="#atlas"><img src="editions/silicon.svg" width="38" height="38" alt=""><span>Qing-Qi Chen<small>'+esc(creator?T.ctag:T.tag)+'</small></span></a><nav class="topnav">'+(demoEnabled?'':link('#atlas',T.nav1))+(demoEnabled?link('#products',lang==='en'?'Engineering overview':'工程總覽','pd-nav'):'')+link('#assistant',T.nav2)+link('#practice',T.nav3)+(creator?link('#studio',T.nav4):'')+'</nav><div class="langs" aria-label="Languages">'+[['en','EN'],['zh','繁中'],['ja','日本語']].map(([l,v])=>'<button data-lang="'+l+'" lang="'+({en:'en',zh:'zh-Hant',ja:'ja'}[l])+'" aria-pressed="'+(l===lang)+'">'+v+'</button>').join('')+'</div></div>';
    const labels=creator?T.chero:T.hero;
    const skills=[0,1,2].map((x)=>'<div class="traceGroup"><strong>'+esc(T.branches[x])+'</strong><div>'+[x*2,x*2+1].map(i=>btn(ids[i],T.treeNames[i])).join('')+'</div></div>').join('');
    $('#site').innerHTML='<section id="atlas" class="hero"><div class="wrap heroGrid"><div class="headline"><p class="ey heroEy"><i></i>'+esc(creator?T.cstart:T.start)+'</p><h1>'+esc(labels[0])+'<br><em>'+esc(labels[1])+'</em></h1><p class="dek">'+esc(creator?T.cintro:T.intro)+'</p><div class="chips">'+(lang!=='ja'?'':'<span>'+esc(T.profile)+'</span><span>Notion Ambassador</span>'+(creator?'<span>YouTuber</span>':''))+'</div><div class="actions">'+link(creator?'#studio':'#assistant',creator?T.ccta:T.cta,'primary')+link(creator?'#assistant':'#career',creator?T.nav2:T.secondary)+'</div></div>'
    +'<div class="atlasWindow"><div class="windowHead"><span class="mapTitle"><i></i>'+esc(T.maps)+'</span><div class="viewSwitch"><button id="mapToggle">'+esc(T.map)+'</button><button id="treeToggle">'+esc(T.tree)+'</button></div></div><div id="chartStage" aria-label="'+esc(T.diagram)+'"><canvas id="ocean" aria-hidden="true"></canvas><div id="pins">'+ids.map((id,i)=>'<button hidden class="mapPin pin-'+id+'" data-place="'+id+'" aria-label="'+esc(T.mapName[i])+'"><span>'+String(i+1).padStart(2,'0')+'</span><small>'+esc(T.mapName[i])+'</small></button>').join('')+'</div></div><div id="skillPanel" hidden><div class="treeRoot"><img src="editions/silicon.svg" alt=""><b>'+esc(T.trunk)+'</b></div><div class="treeBranches">'+skills+'</div></div><div class="windowFoot"><span id="mapHint"></span><div id="controls">'+['↶','↷','⌖','+','−'].map((sym,i)=>'<button data-camera="'+i+'" aria-label="'+esc(T.rot[i])+'" title="'+esc(T.rot[i])+'">'+sym+'</button>').join('')+'</div></div></div></div></section>'
    +'<section id="note" class="wrap projectNote" hidden></section>'+(demoEnabled?'<section id="products" aria-labelledby="products-title"></section>':'')+'<section id="career" class="career" aria-labelledby="career-heading"><div class="wrap timeGrid"><div><p class="ey">'+T.time+'</p><h2 id="career-heading">'+esc(T.tTitle)+'</h2><p>'+esc(T.tLead)+'</p></div><ol class="roleTrack" role="list">'+T.years.map((year,i)=>'<li'+(i===2?' class="addedRole"':'')+'><div class="roleMeta"><time class="year" datetime="'+['2021','2023','2026'][i]+'">'+esc(year)+'</time>'+(i===2?'<span class="roleTag">'+esc(T.added)+'</span>':'')+'</div><strong>'+esc(T.roles[i])+'</strong><p>'+esc(T.dates[i])+'</p></li>').join('')+'</ol></div>'+earlierWork()+'</section>'
    +'<section id="assistant" class="wrap chapter"><div class="chapterHead"><div><p class="ey">'+T.flag+'</p><h2>'+T.fh+'</h2></div><p>'+T.fb+'</p></div><p class="demo-scope">'+esc(scan.notice)+'</p><div id="assistant-demo"></div>'+handoverExercise()+'</section>'
    +(creator?film():'')
    +'<section id="practice" class="wrap chapter"><div class="chapterHead"><div><p class="ey">'+T.index+'</p><h2>'+T.prTitle+'</h2></div><p>'+T.prLead+'</p></div><div class="practiceGrid"><article id="notion"><div class="notionArt" aria-hidden="true"><div class="paper paper1"><b>N</b><i></i><i></i></div><div class="paper paper2"><b>AI</b><i></i><i></i></div><div class="paper paper3"><b>✓</b><i></i><i></i></div></div><div class="articleText"><p class="ey">'+T.notion+'</p><h3>'+esc(D.notion.heading)+'</h3><p>'+esc(D.notion.body)+'</p><p class="fact">'+esc(D.notion.proof)+'</p>'+link(D.notion.href||'#notion-demo',D.notion.cta||T.cases)+'</div></article>'
    +'<article id="market"><div class="productArt" role="img" aria-label="'+esc(T.product)+'">'+(lang!=='ja'?'<img src="../posters/g/tingzhai-1.jpg" alt=""><img src="../posters/g/tingzhai-2.jpg" alt="">':'<img src="posters/g/woordjes-1.jpg" alt=""><img src="posters/g/tango-1.jpg" alt="">')+'</div><div class="articleText"><p class="ey">'+T.market+'</p><h3>'+esc(D.market.heading)+'</h3><p>'+esc(D.market.body)+'</p><p class="fact">'+esc(D.market.proof)+'</p>'+link(D.market.href,D.market.cta)+'</div></article></div><details id="notion-demo"><summary>'+esc(T.cases)+'</summary><div id="lab"></div></details></section>';
    $('#colophon').innerHTML='<div class="wrap"><span>Qing-Qi Chen · '+esc(creator?T.ctag:T.tag)+'</span><div class="actions">'+link('https://www.linkedin.com/in/qing-qi-jason-chen-7b587a87','LinkedIn')+link('#atlas',T.back)+'</div></div>';
    if(creator)$('#skillPanel .treeBranches').insertAdjacentHTML('beforeend','<div class="traceGroup"><strong>'+esc(T.studioLabel)+'</strong><div>'+link('#studio',T.ccta,'studioNode')+'</div></div>');
    const w=walks[lang];
    $('#atlas').insertAdjacentHTML('beforeend','<nav class="wrap signalPath copperTrail" aria-label="'+esc(w.title)+'"><strong>'+esc(w.title)+'</strong><ol>'+ids.map((id,i)=>'<li><button type="button" class="signalLink" data-place="'+id+'"><b aria-hidden="true">'+String(i+1).padStart(2,'0')+'</b>'+esc(w.stops[i])+'</button></li>').join('')+'</ol></nav>');
    $$('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;build();persist();$('[data-lang="'+lang+'"]').focus({preventScroll:true})});
    $('#treeToggle').onclick=()=>{tree=true;mode()};$('#mapToggle').onclick=()=>{tree=false;mode()};
    $$('[data-place]').forEach(b=>b.onclick=()=>place(b.dataset.place));
    if(retained){$('#ocean').replaceWith(retained);pins(locs);}
    else try{cam=window.IslandScene.mount({canvas:$('#ocean'),onSelect:id=>{if(id==='broadcast'&&creator){const h=$('#studio h2');h.tabIndex=-1;focusAt(h)}else if(ids.includes(id))place(id)},onFrame:pins})}catch{}
    if(!cam)tree=true;mode();$$('[data-camera]').forEach(b=>b.onclick=()=>{[()=>cam?.rotate(-Math.PI/7),()=>cam?.rotate(Math.PI/7),()=>cam?.reset(),()=>cam?.zoom(1.18),()=>cam?.zoom(1/1.18)][+b.dataset.camera]()});
    $('.headline .chips').insertAdjacentHTML('beforebegin',(scan.pilot?'<p class="pilot-callout">'+esc(scan.pilot)+'</p>':'')+'<p class="career-scan">'+esc(scan.career)+'</p>');
    $('.headline .actions a[href="#assistant"]').textContent=T.cta;
    if(demoEnabled){
      const actions=$('.headline .actions');
      actions.querySelector('.primary').className='textlink';
      actions.insertAdjacentHTML('afterbegin',link('#products',lang==='en'?'Explore nine products':'探索九個產品','primary'));
    }
    bindExercise();
    if(demoEnabled)window.ProductDemos.mount($('#products'),lang);
    if(previousDemo)$('#assistant-demo').replaceWith(previousDemo);
    shut=window.EditionAssistant.mount($('#assistant-demo'),lang);window.renderLab?.(lang);
    if(selected)place(selected,false);if(location.hash==='#notion-demo')$('#notion-demo').open=true;
    if(held)$('[data-lang="'+lang+'"]').focus({preventScroll:true});
  }
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const hash=a.getAttribute('href');if(hash==='#notion-demo'){const det=$('#notion-demo');det.open=true;const c=selected==='school'?1:0;det.querySelector('[data-xl="case-'+c+'"]')?.click();}});
  window.addEventListener('hashchange',()=>{if(location.hash==='#evidence'&&$('#evidence'))$('#evidence').open=true});
  build();if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}))}
})();
