// Isolated exhibit: all note content and output are fictional, deterministic and local.
(() => {
  'use strict';
  const products = ['A','B','C'];
  const langKey = l => /^zh/.test(l) ? 'zh' : /^ja/.test(l) ? 'ja' : 'en';
  const strings = {
    en: {
      label:'Product Assistant · Interactive exhibit', title:'At the shift change', sample:'Fictional notes', pilot:'Pilot: three products · 2–3 colleagues started using it.',
      about:'I worked within the tools available at ASML: Teams channels, Planner and scheduled prompts. I ran knowledge-transfer sessions so colleagues could try the workflow.',
      modes:['Pass down','Find an answer','Compare lessons'], notebook:'Product notebook', source:'Source note', product:'Product', output:'Working copy',
      titles:['Prepare the next shift','Ask the notebook','Learn across products'], instructions:['Pick a note and decide who takes the next check.','Pick a note and a question. Does the source actually contain an answer?','Select which product notes to compare. Look for an issue that appears more than once.'],
      labels:['Next check','Current owner','Review date'], unknown:'Not recorded', ownerLabel:'Hand this check to', pick:'Choose a receiving shift', shifts:['Day shift','Evening shift','On-call coordinator'],
      create:'Build handover', handoverTitle:'Handover ready for review', newOwner:'Receiving owner', question:'Question', questions:['What is the next check?','Who owns it now?','When is the review?'],
      cite:'Supporting note', notFound:'This note does not give a review date. Ask the owner; do not infer one.', missing:'The source has no entry for this field.', answer:'Answer from this note',
      compare:'Notes to compare', compareHelp:'Choose at least two notes.', generate:'Find a shared lesson', lesson:'Candidate lesson', lessonBody:'Record the next check and its receiving owner together, then have the next shift confirm the handover.',
      reason:'Each selected note describes a handoff detail that was missed.', confirm:'Mark reviewed in this demo', reviewed:'Reviewed in this demo', waiting:'Pick at least two products to generate a candidate.', human:'A person decides whether this lesson belongs in the playbook.',
      blank:'Your handover will appear here.', notMeasured:'Illustration only; no real Teams data or measured time savings.', shared:'Compared notes', src:'Note', collapse:'Implementation notes', selection:'Active product',
      notes:[
        {name:'Checklist revision',line:'A checklist revision was handed over without a link to the current copy.',next:'Verify the latest checklist link',who:'Day shift',when:null},
        {name:'Review ownership',line:'A review was announced, but the receiving shift was not named in the handover.',next:'Name the receiving shift in the review note',who:'Evening shift',when:'Thursday at 14:00'},
        {name:'Open follow-up',line:'A follow-up was copied into a new note without its next check.',next:'Attach the next check to the open item',who:'On-call coordinator',when:'Friday at 09:00'}]
    },
    zh: {
      label:'Product Assistant · 互動示範',title:'換班的那一刻',sample:'虛構筆記',pilot:'試用範圍：三個產品，兩三位同事開始使用。',
      about:'我用 ASML 允許的 Teams 頻道、Planner 和定時提示設計流程，再帶同事走過操作，讓他們能親自試用。',
      modes:['做一次交接','從紀錄找答案','萃取跨產品經驗'],notebook:'產品工作筆記',source:'原始筆記',product:'產品',output:'處理結果',
      titles:['交給下一班','問問這則筆記','從三個產品找共通點'],instructions:['挑一則筆記，再決定把下一項檢查交給誰。','挑一則筆記，再選一個問題。原文真的有答案嗎？','選擇想比對的產品筆記，找出不只一個團隊遇過的交接問題。'],
      labels:['下一項檢查','目前負責人','檢視時間'],unknown:'未記錄',ownerLabel:'下一項檢查交給',pick:'選擇接手班別',shifts:['早班','晚班','值班協調人'],
      create:'產生交接摘要',handoverTitle:'交接摘要，待確認',newOwner:'新接手者',question:'想問什麼？',questions:['下一項檢查是什麼？','現在由誰負責？','什麼時候要檢視？'],
      cite:'答案依據',notFound:'這則筆記沒有檢視時間。要問負責人，不能自己猜一個。',missing:'原始紀錄的這個欄位是空白。',answer:'根據這則筆記的回答',
      compare:'要比對的筆記',compareHelp:'至少選兩則筆記。',generate:'找出共通經驗',lesson:'待確認的經驗',lessonBody:'把下一項檢查與接手者寫在一起，請下一班確認已收到交接。',
      reason:'選取的筆記都提到了交接時遺漏的資訊。',confirm:'在示範中完成人工確認',reviewed:'已在示範中確認',waiting:'先選至少兩個產品，再整理共通經驗。',human:'這條經驗要不要收入團隊手冊，最後由人決定。',
      blank:'你的交接摘要會顯示在這裡。',notMeasured:'僅為示意；不含真實 Teams 資料，也不代表已量測的節時成效。',shared:'比對來源',src:'筆記',collapse:'實作與試用範圍',selection:'目前的產品',
      notes:[
        {name:'清單版本',line:'換班時交了新版清單，卻沒附上最新版本的連結。',next:'確認最新檢查清單的連結',who:'早班',when:null},
        {name:'檢視負責人',line:'大家知道有一場檢視，但交接時沒寫是哪個班別要接手。',next:'在檢視紀錄補上接手班別',who:'晚班',when:'週四 14:00'},
        {name:'未結案的追蹤',line:'追蹤項目被複製到新的筆記，卻漏了下一項檢查。',next:'在未結項目附上下一項檢查',who:'值班協調人',when:'週五 09:00'}]
    },
    ja: {
      label:'Product Assistant · 操作デモ',title:'交代のタイミングで',sample:'架空のメモ',pilot:'3製品を対象に、同僚2〜3人が試用を始めました。',
      about:'ASMLで使用できるTeamsのチャネル、Planner、定期プロンプトで仕組みを作り、引き継ぎの場で同僚に使い方を共有しました。',
      modes:['引き継ぐ','答えを探す','製品間で学ぶ'],notebook:'製品ノート',source:'元のメモ',product:'製品',output:'処理結果',
      titles:['次のシフトへ','このメモに尋ねる','製品間の共通点を探す'],instructions:['メモを選び、次の確認を誰に引き継ぐか決めてください。','メモと質問を選択してください。その答えは本当に書かれていますか。','比較したい製品メモを選び、複数の製品で起きた引き継ぎの問題を探します。'],
      labels:['次の確認事項','現在の担当','確認日時'],unknown:'記載なし',ownerLabel:'次の確認を引き継ぐ相手',pick:'引き継ぎ先を選択',shifts:['日勤','夕勤','当番の調整担当'],
      create:'引き継ぎを作成',handoverTitle:'引き継ぎ案・要確認',newOwner:'次の担当',question:'質問',questions:['次に何を確認する？','今の担当は誰？','いつ確認する？'],
      cite:'回答の根拠',notFound:'このメモに確認日時はありません。推測せず、担当者に確認してください。',missing:'元のメモのこの項目は空欄です。',answer:'メモに基づく回答',
      compare:'比較するメモ',compareHelp:'2件以上選んでください。',generate:'共通の学びを抽出',lesson:'教訓の候補',lessonBody:'次の確認事項と引き継ぎ先を一緒に記録し、次のシフトに受け取りを確認してもらいましょう。',
      reason:'選んだメモはいずれも、引き継ぎから情報が抜けた事例です。',confirm:'デモ内で確認済みにする',reviewed:'デモ内で確認済み',waiting:'2つ以上の製品を選ぶと教訓の候補を抽出できます。',human:'チームの手順書に残すかどうかは、人が判断します。',
      blank:'ここに引き継ぎ案が表示されます。',notMeasured:'架空のデモです。実際のTeamsデータや、時間短縮の実測値は使用していません。',shared:'照合したメモ',src:'メモ',collapse:'実装と試用範囲',selection:'選択中の製品',
      notes:[
        {name:'チェックリストの版',line:'改訂したチェックリストを引き継ぎましたが、最新版のリンクが抜けていました。',next:'最新版のチェックリストのリンクを確認する',who:'日勤',when:null},
        {name:'レビューの担当',line:'レビューの案内はありましたが、引き継ぎ先のシフトが記載されていませんでした。',next:'レビューのメモに引き継ぎ先を記入する',who:'夕勤',when:'木曜 14:00'},
        {name:'未完了の対応',line:'未完了の項目が新しいメモに転記されましたが、次の確認事項が抜けていました。',next:'未完了の項目に次の確認事項を添える',who:'当番の調整担当',when:'金曜 09:00'}]
    }
  };
  const modes=['handover','answer','lessons'];
  const lessonBySources={
    en:{'01':'Put the current checklist link and the name of the receiving shift in the same handover.','02':'Keep the latest source link beside the next check when copying a follow-up.','12':'Record the next check and its receiving owner together, then ask the next shift to confirm.','012':'Before closing a handover, check three things: the current source link, who receives it, and the next action.'},
    zh:{'01':'把最新版清單的連結和接手班別一起寫進交接摘要。','02':'複製追蹤事項時，把最新版來源連結和下一個檢查動作一起帶過去。','12':'把下一項檢查和接手者寫在一起，再請接班同事確認。','012':'交接結束前核對三件事：最新版來源、接手者，以及下一項檢查動作。'},
    ja:{'01':'最新版のチェックリストのリンクと、引き継ぎ先のシフト名を同じメモに残しましょう。','02':'未完了事項を転記するときは、最新の参照先と次の確認事項を一緒に残しましょう。','12':'次の確認事項と引き継ぎ先を併記し、次のシフトに受け取りを確認してもらいましょう。','012':'引き継ぎを終える前に、最新の参照先、引き継ぎ先、次の確認事項の3点を照合しましょう。'}
  };
  const cell=(cls,txt,tag='div')=>{const el=document.createElement(tag);el.className=cls;if(txt!==undefined)el.textContent=txt;return el;};
  const add=(parent,...els)=>{parent.append(...els);return parent;};
  const btn=(txt,key,val,pressed)=>{const b=cell('pa-button',txt,'button');b.type='button';b.dataset[key]=val;if(pressed!==undefined)b.setAttribute('aria-pressed',String(pressed));return b;};
  const group=(cls,label)=>{const el=cell(cls);el.setAttribute('role','group');el.setAttribute('aria-label',label);return el;};
  const rows=arr=>{const dl=cell('pa-fields',undefined,'dl');arr.forEach(([k,v])=>{add(dl,add(cell('pa-row'),cell('',k,'dt'),cell('',v,'dd')));});return dl;};
  const noteCode=i=>'N–0'+(i+1);
  const code=(txt)=>cell('pa-code',txt,'span');
  const strip=(label,text)=>add(cell('pa-strip'),cell('pa-overline',label,'span'),cell('',text,'strong'));
  const mounts=new WeakMap();
  function mount(host,language='en') {
    if(!host||!(host instanceof Element))return ()=>{};
    const lang=langKey(language), c=strings[lang];
    const key=host.dataset.assistantLang!==undefined ? host.dataset.assistantLang : null;
    const previous=mounts.get(host);
    // Keep the visitor's place when only the language changes.
    const state=previous?previous.state:{mode:'handover',note:0,owner:'',ready:false,question:0,chosen:new Set([0,1,2]),generated:false,reviewed:false};
    if(previous)previous.destroy();
    const root=cell('pa-exhibit');root.lang={en:'en',zh:'zh-Hant',ja:'ja'}[lang];
    const top=cell('pa-head'),ident=cell('pa-ident');add(ident,cell('pa-label',c.label,'span'),cell('pa-title',c.title,'h3'));
    add(top,ident,cell('pa-sample',c.sample,'span'));const bar=group('pa-modes',c.label),area=cell('pa-workspace'),footer=cell('pa-foot');
    const detail=cell('pa-implementation',undefined,'details');add(detail,cell('',c.collapse,'summary'),cell('',c.about+' '+c.pilot,'p'));
    add(footer,detail,cell('pa-disclosure',c.notMeasured,'p'));add(root,top,bar,area,footer);host.replaceChildren(root);host.dataset.assistantLang=lang;
    const primary=(text,action,disabled=false)=>{const b=btn(text,'paAction',action);b.classList.add('pa-primary');b.disabled=disabled;return b;};
    const values=n=>[n.next,n.who,n.when];
    function render(focus){
      bar.replaceChildren(...modes.map((m,i)=>btn(c.modes[i],'assistantMode',m,m===state.mode)));
      const m=modes.indexOf(state.mode),n=c.notes[state.note],desk=cell('pa-desk'),book=cell('pa-book');
      const caption=cell('pa-caption'),spine=cell('pa-bookicon');spine.setAttribute('aria-hidden','true');add(caption,spine,cell('',c.notebook,'span'));
      add(book,caption);
      if(m<2){
        const switcher=group('pa-products',c.selection);products.forEach((v,i)=>add(switcher,btn(c.product+' '+v,'paNote',String(i),i===state.note)));add(book,switcher);
        const sheet=cell('pa-sheet');add(sheet,add(cell('pa-citation'),code(noteCode(state.note)),cell('',c.source,'span')),cell('pa-subtitle',n.name,'h4'),cell('pa-line',n.line,'p'),rows(c.labels.map((label,j)=>[label,values(n)[j]??c.unknown])));add(book,sheet);
      }else{
        const picks=group('pa-note-list',c.compare);
        c.notes.forEach((note,i)=>{const b=btn('','paCompare',String(i),state.chosen.has(i));
          add(b,cell('pa-check',state.chosen.has(i)?'✓':'＋','span'),add(cell('pa-mini'),code(noteCode(i)+' / '+c.product+' '+products[i]),cell('pa-miniTitle',note.name,'strong'),cell('pa-miniBody',note.line,'span')));add(picks,b);
        });add(book,picks);
      }
      add(desk,cell('pa-kicker',c.output,'span'),cell('pa-desk-title',c.titles[m],'h4'),cell('pa-instruction',c.instructions[m],'p'));
      if(m===0){
        const label=cell('pa-controlLabel',c.ownerLabel,'label'),select=cell('pa-select',undefined,'select');select.dataset.paOwner='';add(select,new Option(c.pick,''));
        c.shifts.forEach((shift,i)=>add(select,new Option(shift,String(i))));select.value=state.owner;add(label,select);add(desk,label,primary(c.create,'build',state.owner===''));
        const result=cell(state.ready?'pa-result':'pa-placeholder');result.dataset.paResult='handover';result.setAttribute('role','status');
        if(state.ready){add(result,strip(noteCode(state.note),c.handoverTitle),rows([[c.labels[0],n.next],[c.newOwner,c.shifts[Number(state.owner)]]]));}else result.textContent=c.blank;add(desk,result);
      }else if(m===1){
        const label=cell('pa-controlLabel',c.question,'label'),select=cell('pa-select',undefined,'select');select.dataset.paQuestion='';c.questions.forEach((q,i)=>add(select,new Option(q,String(i))));select.value=String(state.question);add(label,select);add(desk,label);
        const result=cell('pa-result');result.dataset.paResult='answer';result.setAttribute('role','status');const answer=values(n)[state.question];
        add(result,strip(c.answer,answer??c.notFound),add(cell('pa-source-line'),code(noteCode(state.note)),cell('',c.cite+' · '+(answer?c.labels[state.question]+': '+answer:c.missing),'span')));add(desk,result);
      }else{
        const enough=state.chosen.size>=2;add(desk,primary(c.generate,'generate',!enough));
        const result=cell(state.generated?'pa-result':'pa-placeholder');result.dataset.paResult='lessons';result.setAttribute('role','status');
        if(state.generated){
          const chosen=[...state.chosen].sort(),sources=chosen.map(i=>noteCode(i)).join(' / ');
          add(result,strip(c.lesson,lessonBySources[lang][chosen.join('')]),cell('pa-why',c.reason,'p'),cell('pa-references',c.shared+': '+sources,'p'),cell('pa-human',c.human,'p'));
          if(!state.reviewed)add(result,primary(c.confirm,'review'));else add(result,cell('pa-reviewed','✓ '+c.reviewed,'strong'));
        }else result.textContent=enough?c.human:c.waiting;add(desk,result);
      }
      area.replaceChildren(book,desk);
      if(focus){const target=root.querySelector(focus);if(target)target.focus({preventScroll:true});}
    }
    const handleClick=e=>{
      const b=e.target.closest('button');if(!b||!root.contains(b)||b.disabled)return;
      if(b.dataset.assistantMode!==undefined){state.mode=b.dataset.assistantMode;render('[data-assistant-mode="'+state.mode+'"]');}
      else if(b.dataset.paNote!==undefined){state.note=Number(b.dataset.paNote);state.ready=false;state.owner='';render('[data-pa-note="'+state.note+'"]');}
      else if(b.dataset.paCompare!==undefined){const i=Number(b.dataset.paCompare);state.chosen.has(i)?state.chosen.delete(i):state.chosen.add(i);state.generated=false;state.reviewed=false;render('[data-pa-compare="'+i+'"]');}
      else if(b.dataset.paAction==='build'){state.ready=true;render('[data-pa-action="build"]');}
      else if(b.dataset.paAction==='generate'){state.generated=true;state.reviewed=false;render('[data-pa-action="generate"]');}
      else if(b.dataset.paAction==='review'){state.reviewed=true;render('[data-pa-action="generate"]');}
    };
    const handleChange=e=>{if(e.target.matches('[data-pa-owner]')){state.owner=e.target.value;state.ready=false;render('[data-pa-owner]');}
      if(e.target.matches('[data-pa-question]')){state.question=Number(e.target.value);render('[data-pa-question]');}};
    root.addEventListener('click',handleClick);root.addEventListener('change',handleChange);render();
    function destroy(){root.removeEventListener('click',handleClick);root.removeEventListener('change',handleChange);root.remove();if(mounts.get(host)?.destroy===destroy){mounts.delete(host);if(key===null)delete host.dataset.assistantLang;else host.dataset.assistantLang=key;}}
    mounts.set(host,{state,destroy});return destroy;
  }
  window.EditionAssistant={mount};
})();
