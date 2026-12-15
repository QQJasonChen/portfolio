(() => {
  'use strict';
  const creator=document.body.dataset.edition==='creator';
  const copy={
    en:{skip:'Skip to portfolio',tag:'Semiconductor engineering',ctag:'Engineering & studio notes',map:'Island',tree:'Skill tree',nav1:'Project map',nav2:'AI handovers',nav3:'Other work',nav4:'Studio',hero:['From field support','to project lead.'],chero:['From the fab','to the studio.'],intro:"I worked in technical support in Japan and imaging design in the Netherlands. Today I coordinate engineering projects and lead cross-functional work.",cintro:'I’m a semiconductor project integrator and a YouTuber. At work I help engineers pass on what they know; on camera I show people how to put tools to work.',cta:"Try a fictional handover",ccta:'Visit my studio',secondary:'Career history',start:"ASML · SEMICONDUCTOR ENGINEERING",cstart:'LITHOGRAPHY / NPI + PUBLIC TEACHING',maps:'Work Island',drag:'Drag to rotate. Select a building.',rot:['Rotate left','Rotate right','Reset view','Zoom in','Zoom out'],fallback:'Use the skill tree to explore each project.',trunk:'Semiconductor engineering',branches:['Engineering integration','Workflow adoption','Product decisions'],caseTitle:'Project fieldnote',w:'Decision & work',proof:'Evidence',close:'Close project',time:'ASML · THE NETHERLANDS',tTitle:'How my role at ASML evolved',tLead:"I moved from technical support in Japan to imaging design in the Netherlands, then into project integration and leadership.",years:['2021','2023','2026'],roles:['Design Engineer · D&E Imaging','Project Integrator','Project Integrator + Project Lead'],dates:["I worked on imaging design and engineering analysis.","I coordinated engineering projects across disciplines.","I took on project leadership alongside my integration work."],added:'Added responsibility',flag:"INDEPENDENT EXERCISE · FICTIONAL NOTES",fh:"What can a handover actually tell you?",fb:"A note records a decision. Can the next person tell why it was made? This fictional example separates evidence from assumptions.",index:'INDEPENDENT PROJECTS',prTitle:'Who checks the work?',prLead:'For an education team, the question was who should approve an AI draft. For a podcast listener, it was how to tell when a download was incomplete.',notion:'TEAM WORKFLOW',market:'TINGZHAI · OFFLINE RELIABILITY',product:'TingZhai podcast player and transcript views',cases:'Try the client workflows',studio:'PUBLIC STUDIO / YOUTUBER',splay:'Play on YouTube',channel:'Browse the channel',studioLabel:'On camera',by:'Qing-Qi Chen',back:'Back to the island',links:'Project links',contact:'Contact',music:'Open project',from:'Select a branch to see the work.',treeNames:['Coordinate engineering work','Build a handover','Keep human review','Return useful feedback','Test product demand','Design for listening'],mapName:['Wafer Works','Handover Lab','Course Atelier','Feedback School','Language Harbor','Podcast Lighthouse'],diagram:'Map of fictional landmarks representing projects',details:'Explore the decision and evidence for this project.',watch:'Watch the case',pilot:"DEMO",visited:'Current landmark',label:'FIELD GUIDE',sample:'A public example',jump:'Jump to project',profile:'Project Integrator at ASML',returnTo:'Back to map'},
    zh:{skip:'跳至作品集',tag:'半導體工程',ctag:'工程與創作手記',map:'作品島',tree:'技能樹',nav1:'島嶼地圖',nav2:'交接練習',nav3:'精選實作',nav4:'攝影棚',hero:['從現場支援，','到帶領專案。'],chero:['從微影現場，','到鏡頭前。'],intro:"我在日本做技術支援，到荷蘭後轉做成像設計，現在負責跨團隊的專案整合與帶領。",cintro:'我是半導體專案整合工程師，也是 YouTuber。在公司，我想辦法讓專案換人之後，工程經驗也留得下來；打開鏡頭，我示範怎麼讓別人也用得起一套工具。',cta:"體驗虛構交接案例",ccta:'進我的攝影棚',secondary:'看我的工程歷程',start:"ASML · 半導體工程",cstart:'微影設備／新產品導入 × 公開教學',maps:'作品之島',drag:'拖曳轉動，點建築看專案。',rot:['向左轉','向右轉','還原視角','放大','縮小'],fallback:'你也可以從技能樹探索全部專案。',trunk:'半導體工程',branches:['工程整合','工作流程導入','產品決策'],caseTitle:'專案筆記',w:'我做的決定與工作',proof:'看得到的證據',close:'關閉專案',time:'ASML · 荷蘭',tTitle:'我在 ASML 的角色如何改變',tLead:"從日本的技術支援，轉到荷蘭做成像設計，再到專案整合與帶領。",years:['2021','2023','2026 年'],roles:['D&E 成像設計工程師','專案整合工程師','專案整合工程師，兼任專案負責人'],dates:["從事成像設計與工程分析。","協調跨領域工程專案。","持續負責專案整合，同時兼任專案負責人。"],added:'新增職責',flag:"個人示範 · 虛構筆記",fh:"一份交接筆記，能告訴你什麼？",fb:"紀錄裡有決定，但看得出原因嗎？用虛構的筆記練習分辨事實與推測。",index:'獨立作品',prTitle:'最後一步，誰來確認？',prLead:'教育團隊要決定由誰核准 AI 草稿。聽 Podcast 的人，則需要知道下載的內容是不是齊全。',notion:'團隊流程',market:'聽摘・離線收聽',product:'聽摘的 Podcast 播放器與逐字稿畫面',cases:'試走教育客戶的工作流程',studio:'公開攝影棚／YOUTUBER',splay:'到 YouTube 看這支影片',channel:'看我的頻道',studioLabel:'鏡頭前的我',by:'Qing-Qi Chen',back:'回到島嶼',links:'作品連結',contact:'聯絡',music:'打開作品',from:'沿著分支點選一項能力，就能看到對應作品。',treeNames:['協調 工程專案','設計團隊交接','保留人工審稿','交回有用的回饋','測試產品需求','為收聽情境設計'],mapName:['晶圓工坊','產品交接觀測站','教材工作室','回饋學堂','語言港口','聽摘燈塔'],diagram:'以虛構島嶼地標代表真實專案',details:'查看實際判斷與作品證據。',watch:'看作品',pilot:"示範",visited:'目前地標',label:'島嶼手冊',sample:'一個公開作品',jump:'前往專案',profile:'ASML 專案整合',returnTo:'回到地圖'},
    ja:{skip:'作品集へ',tag:'エンジニアのフィールドノート',ctag:'技術と制作のフィールドノート',map:'仕事の島',tree:'スキルツリー',nav1:'島の地図',nav2:'引き継ぎ練習',nav3:'主な取り組み',nav4:'スタジオ',hero:['露光装置の現場から、','次の案件へ。'],chero:['露光装置の現場から、','カメラの前へ。'],intro:"日本での技術サポートとオランダでの結像設計を経て、現在はプロジェクト統合と案件のリードを担当しています。",cintro:'半導体のプロジェクト統合を担当する傍ら、YouTuberとしても活動しています。職場では担当が変わっても経験が残る仕組みを考え、動画ではツールを実際に使う方法を紹介しています。',cta:"架空の引き継ぎを体験",ccta:'スタジオを見る',secondary:'技術者としての歩み',start:"ASML · 半導体エンジニアリング",cstart:'露光装置／新製品導入 × 情報発信',maps:'仕事の島',drag:'ドラッグで回転。建物を選ぶと事例が開きます。',rot:['左に回転','右に回転','視点を戻す','拡大','縮小'],fallback:'スキルツリーからも各事例を確認できます。',trunk:'半導体エンジニアリング',branches:['開発部門間の調整','業務フロー導入','製品の意思決定'],caseTitle:'事例ノート',w:'担当と判断',proof:'結果と根拠',close:'事例を閉じる',time:'エンジニアとしての歩み',tTitle:'ASMLでの役割の変化',tLead:"日本での技術サポートからオランダでの結像設計、プロジェクト統合と案件のリードへ。",years:['2021年','2023年','2026年'],roles:['結像設計','プロジェクト統合','プロジェクト統合と案件リード'],dates:["結像設計と技術分析を担当しました。","分野をまたぐ技術プロジェクトの調整を担当しました。","プロジェクト統合に加え、案件のリードも担当しています。"],added:'新たに兼務',flag:"個人のデモ · 架空のメモ",fh:"引き継ぎメモから何が読み取れるか。",fb:"決定だけでなく理由も分かりますか。架空のメモを使って、事実と推測を区別してみましょう。",index:'現場の外での実践',prTitle:'チームと製品で試したこと',prLead:'チームには引き継いだ後も使える仕組みを。個人の製品では、学習者が使い続けたいと思える体験を考えています。',notion:'チームの業務フロー',market:'製品の判断',product:'WoordjesとTangoの実際の画面',cases:'教育チームの事例を体験する',studio:'公開スタジオ／YOUTUBER',splay:'YouTubeでこの動画を見る',channel:'チャンネルを見る',studioLabel:'カメラの前で',by:'Qing-Qi Chen',back:'島に戻る',links:'作品リンク',contact:'連絡',music:'作品を開く',from:'スキルを選ぶと対応する事例に進みます。',treeNames:['技術案件を調整','引き継ぎを設計','人による承認','講評を返す','製品需要を検証','聴く場面から設計'],mapName:['ウェハ工房','引き継ぎ観測所','教材アトリエ','講評の学び舎','語学の港','聴く灯台'],diagram:'架空の島の建物で各プロジェクトを表す地図',details:'判断と成果を事例で確認できます。',watch:'作品を見る',pilot:"デモ",visited:'現在の地点',label:'島のガイド',sample:'公開している一例',jump:'事例へ',profile:'ASML プロジェクト統合',returnTo:'地図に戻る'}
  };
  const projectMemory={
    en:{
      method:'How to read a handover',
      build:'This exercise uses fictional notes. Choose a record and check what it actually supports before passing it on.',
      scenarios:[['Draft a brief','Identify the decision, the reason and the next step.'],['Check a source','If the note gives no date, leave the question open.'],['Review a lesson','Compare examples and decide whether a suggestion is supported.']],
      status:'This independent example uses no company data, systems or live AI.'
    },
    zh:{
      method:'如何讀一份交接筆記',
      build:'示範採用虛構的筆記。先選一份紀錄，看看哪些內容有依據，再決定要交接什麼。',
      scenarios:[['整理摘要','列出決定、理由與下一步。'],['回查來源','如果筆記裡沒有日期，就把它留作待確認事項。'],['判斷經驗是否適用','比較範例，判斷建議是否有足夠依據。']],
      status:'這是個人作品示範，不使用公司資料、公司系統或即時 AI。'
    },
    ja:{
      method:'引き継ぎメモの読み方',
      build:'架空のメモを使った練習です。記録で確認できることと推測を区別してみてください。',
      scenarios:[['要約を作る','決定事項、理由、次の行動を整理します。'],['出典を確かめる','日付の記載がなければ、確認事項として残します。'],['教訓を検討する','複数の例を比べて、提案の根拠を確認します。']],
      status:'個人のデモです。勤務先の資料やシステム、リアルタイムのAIは使用していません。'
    }
  };
  const ids=['fab','memory','studio','school','apps','audio'], $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  // Stations on the same road, not stages of a single client engagement.
  const walks={
    en:{title:'Follow the copper trail',stops:['Fab floor','Handover','Course team','Feedback','Language apps','Listening'],next:['A project changes hands. Where can the new owner find the reason behind a decision?','A handover needs a reader. Who decides whether an AI draft is ready to teach?','What changes when the person waiting for feedback is a learner, not an editor?','What if there is no instructor to tell the learner what to practise next?','A learner can tap a screen. How do you save an idea when your hands are busy?','Back at the fab, what would make the next person’s job easier?'],forward:'Walk to',public:'Side trip: see how I teach Notion on camera'},
    zh:{title:'沿著島上的銅線走',stops:['微影現場','團隊交接','教材審稿','作業回饋','語言 App','聽摘'],next:['專案換人接手了，他要去哪裡找回當初做決定的理由？','交接要有人接；換成 AI 產出的教材，誰判斷可以交出去？','如果等回饋的不是編輯，而是交作業的學員呢？','沒有老師在旁邊，怎麼讓學習者知道下一步可以練什麼？','練單字時可以點螢幕；雙手沒空時，又怎麼記下剛聽到的想法？','回到微影現場：怎麼做，能讓下一個接手的人容易一點？'],forward:'走到',public:'支線：看我怎麼在鏡頭前教 Notion'},
    ja:{title:'銅色の道をたどる',stops:['露光装置','引き継ぎ','教材の編集','課題の講評','語学アプリ','音声メモ'],next:['案件の担当が変わったとき、後任は判断の理由をどこで確かめられる？','引き継ぎには受け手がいる。では、AIの下書きを教材として渡せるか、誰が決める？','講評を待つ相手が編集者ではなく、課題を出した受講者だったら？','先生がそばにいなくても、次に何を練習すればいいか分かるだろうか。','単語の練習では画面をタップできる。両手がふさがっているときは、聞いた言葉をどう残す？','再び露光装置の現場へ。次に担当する人が困らないために、何を残そうか。'],forward:'次の地点：',public:'寄り道：Notionの使い方を動画で伝える'}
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
      label:'Fictional support exercise',scope:'Illustration only · No live AI or company data',
      title:'Would you close this issue?',
      situation:'After a software update, a recurring alert disappeared. As you take over the project, you find a note from the previous owner: “Fixed by the update.”',
      log:['Alert recorded. Cause unknown.','Update installed. Two checks showed no alert.','The same alert returned. No further changes were recorded.'],
      toggle:['Reveal the next report','Back to the first report'],handover:'My handover',
      decision:['Two clear checks do not prove a fix.','The alert returned. Keep the issue open.'],
      checks:[
        ['Observed','No alert in the two checks after the update.','The symptom returned after two clear checks.'],
        ['Unknown','Whether the update caused the change.','What caused the repeat alert, and whether the update had any effect.'],
        ['Next step','Ask the issue owner to define what would count as a verified fix before closing the case.','The issue owner should compare both reports and agree on a repeatable check with the service team.']
      ],
      rule:'My review rule: every claim needs a source. An unanswered question needs an owner.'
    },
    zh:{
      label:'虛構的現場案例',scope:'互動示意，不使用即時 AI 或公司資料',
      title:'你會把這個問題結案嗎？',
      situation:'軟體更新後，反覆出現的警示消失了。你接手專案時，看到原負責人留下的筆記：「更新後已修復。」',
      log:['出現警示，原因不明。','更新完成，連續兩次檢查都沒有警示。','同一個警示再度出現，期間沒有其他變更紀錄。'],
      toggle:['查看下一筆紀錄','回到第一份交接'],handover:'我會這樣交接',
      decision:['兩次沒看到警示，還不能證明已修復。','警示又出現了，先不結案。'],
      checks:[
        ['已確認','更新後檢查了兩次，都沒看到警示。','連續兩次檢查都正常，之後警示再次出現。'],
        ['待釐清','警示消失是否跟這次更新有關？','警示為什麼反覆出現？這次更新是否有影響？'],
        ['下一步','請負責人先定義怎樣才算驗證修復成功，再決定能不能結案。','請負責人比對兩次紀錄，和現場團隊訂出可重複驗證的步驟。']
      ],
      rule:'我的交接原則：每個結論都要找得到依據，每個待釐清的問題都要有人追。'
    }
  };
  let reportExpanded=false;
  function handoverExercise(){
    const x=exercise[lang];
    if(!x)return '';
    return `<article id="evidence" class="evidence" aria-labelledby="evidence-title">
      <header><span class="ey">${esc(x.label)}</span><span>${esc(x.scope)}</span></header>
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
    </article>`;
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
    const T=t(),D=s(),held=document.activeElement?.dataset?.lang,retained=cam&&$('#ocean');if(typeof shut==='function')shut();
    document.documentElement.lang={en:'en',zh:'zh-Hant',ja:'ja'}[lang];document.title=lang==='en'?'Qing-Qi Chen | Semiconductor engineering and independent AI projects':lang==='zh'?'Qing-Qi Chen｜半導體工程與個人 AI 作品':(creator?T.chero:T.hero).join('')+' | Qing-Qi Chen';
    $('#skip').textContent=T.skip;
    const scan={en:{career:'2021 Imaging design · 2023 Project integration · 2026 Project leadership',cta:'Try a fictional handover',notice:'An independent exercise using fictional notes. No live AI or company data.'},zh:{career:'2021 成像設計 · 2023 專案整合 · 2026 兼任專案負責人',cta:'試做虛構交接案例',notice:'本示範使用虛構筆記，不讀取公司資料或呼叫即時 AI。'},ja:{career:'2021年 結像設計 · 2023年 プロジェクト統合 · 2026年 案件リードを兼務',cta:'架空の引き継ぎを体験',notice:'個人のデモです。架空のメモだけを使います。'}}[lang];
    const demoEnabled=!creator&&lang!=='ja';
    $('#mast').innerHTML='<div class="wrap bar"><a class="brand" href="#atlas"><img src="editions/silicon.svg" width="38" height="38" alt=""><span>Qing-Qi Chen<small>'+esc(creator?T.ctag:T.tag)+'</small></span></a><nav class="topnav">'+(demoEnabled?'':link('#atlas',T.nav1))+(demoEnabled?link('#products',lang==='en'?'Engineering overview':'工程總覽','pd-nav'):'')+link('#assistant',T.nav2)+link('#practice',T.nav3)+(creator?link('#studio',T.nav4):'')+'</nav><div class="langs" aria-label="Languages">'+[['en','EN'],['zh','繁中'],['ja','日本語']].map(([l,v])=>'<button data-lang="'+l+'" lang="'+({en:'en',zh:'zh-Hant',ja:'ja'}[l])+'" aria-pressed="'+(l===lang)+'">'+v+'</button>').join('')+'</div></div>';
    const labels=creator?T.chero:T.hero;
    const skills=[0,1,2].map((x)=>'<div class="traceGroup"><strong>'+esc(T.branches[x])+'</strong><div>'+[x*2,x*2+1].map(i=>btn(ids[i],T.treeNames[i])).join('')+'</div></div>').join('');
    $('#site').innerHTML='<section id="atlas" class="hero"><div class="wrap heroGrid"><div class="headline"><p class="ey heroEy"><i></i>'+esc(creator?T.cstart:T.start)+'</p><h1>'+esc(labels[0])+'<br><em>'+esc(labels[1])+'</em></h1><p class="dek">'+esc(creator?T.cintro:T.intro)+'</p><div class="chips">'+(lang!=='ja'?'':'<span>'+esc(T.profile)+'</span><span>Notion Ambassador</span>'+(creator?'<span>YouTuber</span>':''))+'</div><div class="actions">'+link(creator?'#studio':'#assistant',creator?T.ccta:T.cta,'primary')+link(creator?'#assistant':'#career',creator?T.nav2:T.secondary)+'</div></div>'
    +'<div class="atlasWindow"><div class="windowHead"><span class="mapTitle"><i></i>'+esc(T.maps)+'</span><div class="viewSwitch"><button id="mapToggle">'+esc(T.map)+'</button><button id="treeToggle">'+esc(T.tree)+'</button></div></div><div id="chartStage" aria-label="'+esc(T.diagram)+'"><canvas id="ocean" aria-hidden="true"></canvas><div id="pins">'+ids.map((id,i)=>'<button hidden class="mapPin pin-'+id+'" data-place="'+id+'" aria-label="'+esc(T.mapName[i])+'"><span>'+String(i+1).padStart(2,'0')+'</span><small>'+esc(T.mapName[i])+'</small></button>').join('')+'</div></div><div id="skillPanel" hidden><div class="treeRoot"><img src="editions/silicon.svg" alt=""><b>'+esc(T.trunk)+'</b></div><div class="treeBranches">'+skills+'</div></div><div class="windowFoot"><span id="mapHint"></span><div id="controls">'+['↶','↷','⌖','+','−'].map((sym,i)=>'<button data-camera="'+i+'" aria-label="'+esc(T.rot[i])+'" title="'+esc(T.rot[i])+'">'+sym+'</button>').join('')+'</div></div></div></div></section>'
    +'<section id="note" class="wrap projectNote" hidden></section>'+(demoEnabled?'<section id="products" aria-labelledby="products-title"></section>':'')+'<section id="career" class="career" aria-labelledby="career-heading"><div class="wrap timeGrid"><div><p class="ey">'+T.time+'</p><h2 id="career-heading">'+esc(T.tTitle)+'</h2><p>'+esc(T.tLead)+'</p></div><ol class="roleTrack" role="list">'+T.years.map((year,i)=>'<li'+(i===2?' class="addedRole"':'')+'><div class="roleMeta"><time class="year" datetime="'+['2021','2023','2026'][i]+'">'+esc(year)+'</time>'+(i===2?'<span class="roleTag">'+esc(T.added)+'</span>':'')+'</div><strong>'+esc(T.roles[i])+'</strong><p>'+esc(T.dates[i])+'</p></li>').join('')+'</ol></div>'+earlierWork()+'</section>'
    +'<section id="assistant" class="wrap chapter"><div class="chapterHead"><div><p class="ey">'+T.flag+'</p><h2>'+T.fh+'</h2></div><p>'+T.fb+'</p></div>'+handoverExercise()+'<div class="memoryCase"><h3>'+esc(projectMemory[lang].method)+'</h3><p>'+esc(projectMemory[lang].build)+'</p><dl>'+projectMemory[lang].scenarios.map(([topic,body])=>'<div><dt>'+esc(topic)+'</dt><dd>'+esc(body)+'</dd></div>').join('')+'</dl><p class="pilot-status">'+esc(projectMemory[lang].status)+'</p></div><div id="assistant-demo"></div></section>'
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
    $('.headline .actions a[href="#assistant"]').textContent=scan.cta;
    if(demoEnabled){
      const actions=$('.headline .actions');
      actions.querySelector('.primary').className='textlink';
      actions.insertAdjacentHTML('afterbegin',link('#products',lang==='en'?'Explore nine products':'探索九個產品','primary'));
    }
    $('#assistant-demo').insertAdjacentHTML('beforebegin','<p class="demo-scope">'+esc(scan.notice)+'</p>');
    bindExercise();
    if(demoEnabled)window.ProductDemos.mount($('#products'),lang);
    shut=window.EditionAssistant.mount($('#assistant-demo'),lang);window.renderLab?.(lang);
    if(selected)place(selected,false);if(location.hash==='#notion-demo')$('#notion-demo').open=true;
    if(held)$('[data-lang="'+lang+'"]').focus({preventScroll:true});
  }
  document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const hash=a.getAttribute('href');if(hash==='#notion-demo'){const det=$('#notion-demo');det.open=true;const c=selected==='school'?1:0;det.querySelector('[data-xl="case-'+c+'"]')?.click();}});
  build();if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}))}
})();
