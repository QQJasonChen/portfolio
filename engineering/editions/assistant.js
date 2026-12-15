// Standalone, deterministic learning example. Only fictional records, no back end.
(() => {
  'use strict';
  const content={
    en:{
      modes:['Check the facts','Hand over','Reuse a lesson'],
      inputs:'Three people, three clues', output:'Ask the assistant',
      sources:[
        ['Reader report · Summary','The reader reported one booking and two emails.'],
        ['Front desk · Booking record','One room reservation appears for this reader and time slot.'],
        ['Tester · Sandbox','Resending a confirmation sent another email without creating a reservation.']
      ],
      prompts:['Did we book twice?','Why two emails?','What’s next?'],
      answers:[
        ['One reservation found.','The desk checked the booking record. Two emails alone do not prove a second booking.',[0,1]],
        ['We don’t know yet.','A resend could explain it. The test shows what is possible, not what happened to this reader.',[0,2]],
        ['Check the delivery history.','Ask the messaging team to match the email records to the booking before naming a cause.',[1,2]]
      ],
      source:'Trace to note', open:'Still open', gap:'Why the second message was sent.', go:'Prepare a handover',
      title:'Someone else takes over',handoff:'Handover for review',to:'Who is taking over?',pick:'Choose a teammate',people:['Colleague covering leave','New project owner','Support coordinator'],
      build:'Draft handover',ready:'Choose a recipient to preview what they will receive. Nothing is sent.',status:'Open · cause unconfirmed',record:'One booking found. Two emails reported.',
      brief:['Check the delivery history before replying.','Keep the case open until the two messages can be traced.','Ask the messaging team to check the send history.'],
      labels:['To','Confirmed','Next action','Unresolved'],reuse:'Compare with other projects',
      compare:'Compare project records', compareHint:'Select at least two projects. Their symptoms may look similar even when the causes differ.',
      projects:[['Study rooms','Two emails, one reservation found.'],['Equipment loans','Two pickup alerts, one active loan.'],['Workshops','Two confirmations, two separate registrations.']],
      lessons:{
        '01':'Count actual bookings or loans separately from notifications. Save both counts in the handover.',
        '02':'Check how many records exist before merging anything. Two emails can point to one reservation or two registrations.',
        '12':'Match each alert to its record. Repeated alerts and separate registrations need different responses.',
        '012':'Before closing a duplicate report, compare message counts with actual records. Never infer the cause from a notification count.'
      },
      idea:'A check for the next project', generate:'Suggest a check',human:'A teammate decides whether this check belongs on the next project’s checklist.',done:'Reviewed in this demo',review:'Mark as reviewed',wait:'Pick at least two records.', trace:'Based on', input:'Selected evidence'
    },
    zh:{
      modes:['查證','交接','跨專案學習'],
      inputs:'三個人，各留下一條線索',output:'問助手',
      sources:[['讀者回報摘要','讀者說只訂了一次，卻收到兩封確認信。'],['櫃台查詢','這位讀者在該時段只有一筆自習室預約。'],['測試紀錄','在測試環境重寄確認信，多了一封信，沒有新增預約。']],
      prompts:['訂了兩次嗎？','為什麼有兩封信？','接下來呢？'],
      answers:[
        ['目前只查到一筆預約。','櫃台查過預約紀錄。收到兩封信，不能證明重複預約。',[0,1]],
        ['原因還不能確定。','重寄是其中一種可能。測試證明它辦得到，不代表這位讀者的信就是這樣來的。',[0,2]],
        ['先比對寄送紀錄。','請通知服務的負責人核對兩封信對應的預約，再判斷原因。',[1,2]]
      ],
      source:'回查依據',open:'待確認',gap:'第二封信為什麼會寄出？',go:'整理交接',
      title:'原負責人不在，換誰接手？',handoff:'交接草稿，待確認',to:'交給誰？',pick:'選擇接手者',people:['休假代理人','新任專案負責人','客服協調窗口'],
      build:'產生交接草稿',ready:'選擇接手者，就能預覽交接內容。不會送出任何訊息。',status:'處理中 · 原因待查',record:'查到一筆預約，讀者表示收到兩封信。',
      brief:['回覆前先查兩封信的寄送紀錄。','先保留此案，確認兩封信的來源後再結案。','請通知服務的負責人核對寄送紀錄。'],
      labels:['接手人','目前已知','下一步','還不確定'],reuse:'看看其他專案的經驗',
      compare:'比對不同專案的紀錄',compareHint:'選兩個以上的專案。表面現象相同，原因不一定相同。',
      projects:[['自習室','收到兩封信，查到一筆預約。'],['器材借用','收到兩次取件通知，有一筆有效借用。'],['工作坊','收到兩封確認信，查到兩筆不同的報名。']],
      lessons:{
        '01':'把預約或借用筆數和通知次數分開查，交接時兩個數字都留下。',
        '02':'先核對原始紀錄再決定是否合併。兩封信可能是一筆預約，也可能是兩筆報名。',
        '12':'逐一核對通知對應的紀錄。重複通知和兩筆不同的報名，處理方式不同。',
        '012':'接到重複通知的回報，結案前先比對通知數與實際筆數，不要只看信件數量就判定原因。'
      },
      idea:'下一個專案可以多做哪一項檢查？',generate:'整理共通檢查項目',human:'由團隊決定是否把這項建議放進下一個專案的檢查清單。',done:'已在示範中確認',review:'我已檢查這項建議',wait:'請至少選兩個專案。',trace:'比對依據',input:'採用的證據'
    },
    ja:{
      modes:['事実を確認','引き継ぐ','他の案件に生かす'],
      inputs:'3人が残した手がかり',output:'記録に基づく回答',
      sources:[['利用者の報告の要約','予約は一度で、確認メールは2通との報告。'],['受付の記録','同じ利用者・時間帯の自習室予約は1件です。'],['テスト結果','テスト環境で確認メールを再送すると、メールだけが増え、予約は増えませんでした。']],
      prompts:['予約は2件？','なぜ2通？','次は？'],
      answers:[['確認できた予約は1件です。','受付の記録を確認しました。メールの数だけでは重複予約と判断できません。',[0,1]],['原因はまだ不明です。','再送の可能性はありますが、テストは今回の原因を証明するものではありません。',[0,2]],['送信履歴を確認します。','通知担当者に2通のメールと予約の照合を依頼します。',[1,2]]],
      source:'根拠を見る',open:'要確認',gap:'2通目が送られた理由。',go:'引き継ぎを作成',
      title:'次の担当者に伝えること',handoff:'引き継ぎ案・要確認',to:'引き継ぎ先',pick:'担当者を選択',people:['休暇中の代理担当者','新しい案件担当者','サポート窓口'],
      build:'下書きを作成',ready:'引き継ぎ先を選ぶと内容が表示されます。実際には送信しません。',status:'対応中・原因は未確認',record:'予約は1件。利用者からメールが2通届いたとの報告。',brief:['返信前に送信履歴を確認する。','2通の送信経緯が分かるまで対応中とする。','通知担当者に送信履歴の確認を依頼する。'],
      labels:['引き継ぎ先','確認済み','次の作業','未確認'],reuse:'他の案件と比較',
      compare:'プロジェクトを比較',compareHint:'2件以上選択してください。同じ症状でも原因が異なることがあります。',
      projects:[['自習室','確認メールは2通、予約は1件。'],['機材の貸出','受け取り通知は2件、貸出は1件。'],['講習会','メールは2通で、別々の申し込みが2件。']],
      lessons:{'01':'予約・貸出の件数と通知数を分けて記録します。','02':'メールが2通でも予約1件、または申し込み2件の場合があります。統合前に実際の件数を確認します。','12':'通知を元の記録と照合し、重複通知と別々の申し込みを区別します。','012':'重複の報告を受けたら、対応を終える前に通知数と実際の件数を照合します。通知数だけで原因を判断しません。'},
      idea:'次の案件に残す確認項目',generate:'確認項目を提案',human:'次の案件のチェックリストに加えるかはチームが決めます。',done:'デモ内で確認済み',review:'確認済みにする',wait:'2件以上選択してください。',trace:'比較した案件',input:'根拠'
    }
  };
  const security={
    en:{
      stages:[['Private work','Inboxes and chats stay out.'],['Human review','Approve a short note.'],['Team record','Keep the decision and its source.'],['Read-only assistant','Cite the notes. Flag what’s missing.']],
      example:'Study room booking', scenario:'A reader got two emails. Did they book the room twice?',
      boundary:'Only the three shared notes below are available for this answer.',ack:'I decide what to share. The assistant cannot send messages or close a case.'
    },
    zh:{
      stages:[['私人工作區','不讀取個人信箱或聊天紀錄。'],['人工篩選','只留下核准分享的摘要。'],['團隊共用紀錄','留下決策和依據。'],['唯讀助手','引用紀錄，標明還不知道的事。']],
      example:'自習室預約',scenario:'讀者收到兩封確認信，就代表訂了兩次嗎？',
      boundary:'回答只能參考下方三則已分享的摘要。',ack:'我決定哪些內容可以分享。助手不能代發訊息，也不能自行結案。'
    },
    ja:{
      stages:[['個人の作業','メールやチャットにはアクセスしない。'],['人が選ぶ','共有してよい要点だけを残す。'],['共有メモ','判断とその根拠を記録する。'],['読み取り専用のAI','根拠を示し、不明な点は保留する。']],
      example:'自習室の予約',scenario:'確認メールが2通。自習室の予約も2件？',
      boundary:'回答に使えるのは次の共有メモ3件だけです。',ack:'共有範囲を決めるのは人です。AIは送信も案件の終了もできません。'
    }
  };
  const art={
    lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
    gate:'<path d="M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5zM8 12l3 3 5-6"/>',
    book:'<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14M6 9h3M15 9h3M6 13h3M15 13h3"/>',
    reply:'<path d="M6 18H3V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-9l-5 3zM7 9h10M7 13h6"/>',
    arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>'
  };
  const icon=id=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art[id]}</svg>`;
  const modes=['answer','handover','lessons'];
  const stateByHost=new WeakMap();
  function mount(host,language){
    const lang=content[language]?language:'en', c=content[lang], s=security[lang];
    const st=stateByHost.get(host)||{mode:'answer',q:0,owner:'',ready:false,chosen:new Set([0,1,2]),generated:false,reviewed:false};
    stateByHost.set(host,st);
    const code=i=>'0'+(i+1);
    const action=(id,label,disabled=false)=>`<button type="button" class="pa-primary" data-pa-action="${id}" ${disabled?'disabled':''}>${label}${icon('arrow')}</button>`;
    function notes(){
      const refs=c.answers[st.q][2];
      return `<h3>${c.inputs}</h3><p class="pa-help">${s.boundary}</p>
        <ol class="pa-sources">${c.sources.map(([who,what],i)=>`<li id="pa-source-${i}" tabindex="-1" class="${refs.includes(i)&&st.mode==='answer'?'cited':''}"><span>${code(i)}</span><div><b>${who}</b><p>${what}</p></div></li>`).join('')}</ol>`;
    }
    function answer(){
      const [headline,text,refs]=c.answers[st.q];
      return `<h3>${c.output}</h3>
        <div class="pa-ask">${c.prompts.map((msg,i)=>`<button data-pa-ask="${i}" aria-pressed="${i===st.q}">${msg}</button>`).join('')}</div>
        <div data-pa-result="answer" class="pa-output" aria-live="polite">
          <strong>${headline}</strong><p>${text}</p>
          <div class="pa-cites">${c.source} ${refs.map(i=>`<button aria-label="${c.source} ${code(i)}" data-trace="${i}">${code(i)}</button>`).join('')}</div>
        </div>
        ${action('handoff',c.go)}`;
    }
    function handover(){
      return `<h3>${c.title}</h3><div class="pa-form"><label>${c.to}<select data-pa-owner><option value="">${c.pick}</option>${c.people.map((person,i)=>`<option value="${i}" ${String(i)===st.owner?'selected':''}>${person}</option>`).join('')}</select></label>${action('build',c.build,st.owner==='')}</div>
        <div data-pa-result="handover" aria-live="polite" class="pa-output">${st.ready?`<strong>${c.handoff}</strong><dl>${[c.people[Number(st.owner)],c.record,c.brief[Number(st.owner)],c.gap].map((v,i)=>`<div><dt>${c.labels[i]}</dt><dd>${v}</dd></div>`).join('')}</dl>`:c.ready}</div>
        ${st.ready?action('reuse',c.reuse):''}`;
    }
    function projectList(){
      return `<h3>${c.compare}</h3><p class="pa-help">${c.compareHint}</p>
        <div class="pa-projects">${c.projects.map(([name,desc],i)=>`<button data-pa-compare="${i}" aria-pressed="${st.chosen.has(i)}"><span aria-hidden="true">${st.chosen.has(i)?'✓':'+'}</span><div><b>${name}</b><p>${desc}</p></div></button>`).join('')}</div>`;
    }
    function lessons(){
      const ids=[...st.chosen].sort();
      return `<h3>${c.idea}</h3>${action('generate',c.generate,ids.length<2)}
        <div class="pa-output" aria-live="polite" data-pa-result="lessons">${st.generated?`
          <strong>${c.lessons[ids.join('')]}</strong><p>${c.trace}: ${ids.map(i=>c.projects[i][0]).join(' · ')}</p>
          <p>${c.human}</p>${st.reviewed?`<b>✓ ${c.done}</b>`:action('review',c.review)}`:ids.length<2?c.wait:c.human}</div>`;
    }
    host.innerHTML=`<div class="pa-exhibit">
      <ol class="pa-flow">${s.stages.map(([label,txt],i)=>`<li><span>${icon(['lock','gate','book','reply'][i])}</span><div><b>${label}</b><p>${txt}</p></div>${i<3?icon('arrow'):''}</li>`).join('')}</ol>
      <div class="pa-story"><span>${icon("reply")}</span><div><b>${s.example}</b><strong>${s.scenario}</strong></div></div>
      <div class="pa-modes"></div>
      <div class="pa-workspace"></div>
      <div class="pa-foot">${icon('gate')} ${s.ack}</div></div>`;
    const root=host.firstElementChild, area=root.querySelector('.pa-workspace');
    function render(focus){
      root.querySelector('.pa-modes').innerHTML=modes.map((m,i)=>`<button data-assistant-mode="${m}" aria-pressed="${m===st.mode}"><span>${i+1}</span> ${c.modes[i]}</button>`).join('');
      area.innerHTML=`<div class="pa-book">${st.mode==='lessons'?projectList():notes()}</div><div class="pa-desk">${({answer,handover,lessons})[st.mode]()}</div>`;
      if(focus)root.querySelector(focus)?.focus({preventScroll:true});
    }
    function click(e){
      const b=e.target.closest('button');if(!b||b.disabled)return;
      const d=b.dataset;
      if(d.trace!==undefined){
        const note=root.querySelector('#pa-source-'+d.trace);
        note.focus({preventScroll:true});note.scrollIntoView({block:'nearest'});return;
      }
      if(d.assistantMode||['handoff','reuse'].includes(d.paAction)){
        st.mode=d.assistantMode||(d.paAction==='handoff'?'handover':'lessons');
        render('[data-assistant-mode="'+st.mode+'"]');
        if(d.paAction)root.querySelector('.pa-modes').scrollIntoView({block:'start'});
        return;
      }
      if(d.paAsk!==undefined){st.q=Number(d.paAsk);render('[data-pa-ask="'+st.q+'"]');return;}
      if(d.paCompare!==undefined){
        const i=Number(d.paCompare);st.chosen.has(i)?st.chosen.delete(i):st.chosen.add(i);
        st.generated=false;st.reviewed=false;render('[data-pa-compare="'+i+'"]');return;
      }
      if(d.paAction==='build')st.ready=true;
      if(d.paAction==='generate')st.generated=true;
      if(d.paAction==='review')st.reviewed=true;
      render('[data-pa-action="'+(st.reviewed&&d.paAction==='review'?'generate':d.paAction)+'"]');
    }
    function change(e){
      if(e.target.matches('[data-pa-owner]')){st.owner=e.target.value;st.ready=false;render('[data-pa-owner]');}
    }
    render();root.addEventListener('click',click);root.addEventListener('change',change);
    return ()=>{root.removeEventListener('click',click);root.removeEventListener('change',change);root.remove()};
  }
  window.EditionAssistant={mount};
})();
