// Isolated exhibit: all note content and output are fictional, deterministic and local.
(() => {
  'use strict';
  const products = ['A','B','C'];
  const langKey = l => /^zh/.test(l) ? 'zh' : /^ja/.test(l) ? 'ja' : 'en';
  const strings = {
    en: {
      label:'Product Assistant · Interactive demo', title:'Taking over a project', sample:'Fictional project notes', pilot:'I compare notes across three products. Colleagues have started trying the workflow.',
      about:'I combined company-provided Copilot, Microsoft Teams channels and light automation in Planner with scheduled prompts. I held knowledge-sharing sessions so colleagues could try documenting their own projects and comparing the lessons.',
      modes:['Prepare a handover','Find an answer','Compare lessons'], notebook:'Project notebook', source:'Source note', product:'Product', output:'Working copy',
      titles:['Brief someone covering for you','Get up to speed on a project','Carry a lesson to the next product'], instructions:['Before extended leave, choose a project note and who will cover the open work. Build a brief for them to check.','Imagine you just joined the project. Ask why a decision was made, or when to follow up. Check whether the note actually says.','Compare the fictional project notes. What should the next product team do differently?'],
      labels:['Next action','Current owner','Review date','Reason for the decision'], unknown:'Not recorded', ownerLabel:'Who will take this on?', pick:'Choose a recipient', recipients:['Incoming project owner','Colleague covering leave','Project coordinator'],
      create:'Draft handover', handoverTitle:'Handover draft for review', newOwner:'Proposed recipient', question:'Question', questions:['What happens next?','Who owns this now?','When is the review?','Why did the team make this choice?'],
      cite:'Source', notFound:'This note gives no review date. Ask the owner before putting one on the calendar.', missing:'No review date in this note.', answer:'Answer from this note',
      compare:'Notes to compare', generate:'Suggest a lesson', lesson:'Candidate lesson',
      reason:'This is a suggestion based only on the selected notes.', confirm:'Mark reviewed in this demo', reviewed:'Reviewed in this demo', waiting:'Pick at least two products to suggest a lesson.', human:'The project team decides whether the lesson applies to the next product.',
      blank:'Choose a recipient to prepare a draft.', notMeasured:'Illustration only. No internal Teams data; no measured time saving.', shared:'Compared notes', collapse:'Implementation and pilot', selection:'Active product',
      notes:[
        {name:'Why the checklist changed',line:'A new project member found two versions of the checklist. The team chose to link to the current copy instead of forwarding another attachment.',next:'Add the current checklist link to the project notes',who:'Documentation owner',when:null,why:'Forwarded attachments had left two competing versions.'},
        {name:'Cover during extended leave',line:'Before going on leave, the owner listed an open review but did not name a backup. The coordinator agreed to confirm who would cover it.',next:'Confirm who will cover the open review',who:'Project coordinator',when:'Thursday at 14:00',why:'An open review had no named backup.'},
        {name:'A follow-up for the next product',line:'An earlier project recorded a problem, but not how to check for it again. The incoming project owner proposed adding that check to the new product checklist.',next:'Write down how the new product team should check for the issue',who:'Incoming project owner',when:'Friday at 09:00',why:'The earlier note named the problem but left out the check.'}]
    },
    zh: {
      label:'Product Assistant · 互動示範',title:'當你接手一個專案',sample:'虛構專案筆記',pilot:'我比對三個產品的筆記，同事也已開始試用這套流程。',
      about:'我把公司提供的 Copilot、Microsoft Teams 頻道、Planner 和定時提示串成簡單的自動化流程，再透過知識分享會，帶同事試著記錄自己負責的專案、比對不同產品留下的經驗。',
      modes:['準備交接','從紀錄找答案','比對跨產品經驗'],notebook:'專案工作筆記',source:'原始筆記',product:'產品',output:'整理結果',
      titles:['長假前，把未完的事交給代理人','剛加入專案，先弄懂當初的決定','把經驗帶進下一個產品'],instructions:['假設你準備休長假。選一則專案筆記和接手的人，整理一份可以和對方核對的摘要。','假設你剛加入這個專案。問問當初為什麼這樣決定，或下次何時追蹤，再看看筆記裡有沒有寫。','選幾則虛構的產品筆記來比對。下一個產品遇到類似情況，可以怎麼做？'],
      labels:['下一步','目前負責人','檢視時間','當初這樣決定的原因'],unknown:'未記錄',ownerLabel:'這項工作交給誰？',pick:'選擇接手者',recipients:['新任專案負責人','長假代理人','專案協調窗口'],
      create:'整理交接草稿',handoverTitle:'交接草稿，待雙方確認',newOwner:'預計接手的人',question:'想問什麼？',questions:['下一步要做什麼？','現在由誰負責？','什麼時候要檢視？','當初為什麼這樣決定？'],
      cite:'答案依據',notFound:'這則筆記沒寫檢視時間，排進行事曆前要先問負責人。',missing:'筆記沒有記錄這個時間。',answer:'根據這則筆記的回答',
      compare:'要比對的筆記',generate:'整理經驗建議',lesson:'待確認的經驗',
      reason:'這個建議只根據你選取的筆記整理。',confirm:'在示範中完成人工確認',reviewed:'已在示範中確認',waiting:'先選至少兩個產品，再整理共通經驗。',human:'這個做法是否適用於下一個產品，仍由專案團隊判斷。',
      blank:'選好接手者，就能整理一份草稿。',notMeasured:'僅為示意，不含內部 Teams 資料，也不是節時成效的實測。',shared:'比對來源',collapse:'實作與試用範圍',selection:'目前的產品',
      notes:[
        {name:'為什麼改用清單連結？',line:'新加入的成員找到了兩份不同的檢查清單。團隊決定改放最新版連結，不再轉寄附件。',next:'把目前使用的清單連結補進專案筆記',who:'文件負責人',when:null,why:'轉寄附件後留下了兩個版本，無法直接辨認該用哪一份。'},
        {name:'長假期間，誰接手檢視？',line:'負責人休假前列出了還沒完成的檢視，卻沒寫代理人。專案協調窗口先接下確認代理人的工作。',next:'確認這次檢視由誰代理',who:'專案協調窗口',when:'週四 14:00',why:'這項檢視尚未結案，也還沒有指定代理人。'},
        {name:'留給下一個產品的檢查項目',line:'前一個專案記下了遇到的問題，卻沒記怎麼檢查。新接手的負責人提議把檢查方式加進新產品的清單。',next:'寫清楚新產品團隊該如何檢查這個問題',who:'新任專案負責人',when:'週五 09:00',why:'舊筆記有問題描述，卻沒有可沿用的檢查方式。'}]
    },
    ja: {
      label:'Product Assistant · 操作デモ',title:'プロジェクトを引き継ぐとき',sample:'架空のプロジェクトメモ',pilot:'私は3製品の記録を比較しています。同僚もこの手順を試し始めています。',
      about:'会社で利用できるCopilotとMicrosoft Teamsのチャネルを使い、Plannerと定期プロンプトで記録作業の一部を自動化しました。知識共有会では、担当案件の経緯を残し、製品ごとの経験を比較する手順を同僚と試しました。',
      modes:['引き継ぎを準備','メモから答えを探す','製品間で教訓を比較'],notebook:'プロジェクトノート',source:'元のメモ',product:'製品',output:'整理結果',
      titles:['長期休暇前に代理担当者に伝える','参加したばかりの案件の経緯を知る','経験を次の製品に生かす'],instructions:['長期休暇を取る前に、メモと引き継ぎ先を選びます。代理担当者と確認するための下書きを作ってみてください。','新しく担当になったつもりで、判断の理由や次の確認日を尋ねてください。メモに答えがあるかを確かめます。','架空の製品メモを選んで比較します。次の製品で同じ見落としを防ぐには、何を記録すればよいでしょうか。'],
      labels:['次にすること','現在の担当者','確認日時','判断の理由'],unknown:'記載なし',ownerLabel:'誰に引き継ぎますか？',pick:'引き継ぎ先を選択',recipients:['新しい案件担当者','休暇中の代理担当者','プロジェクト調整担当'],
      create:'引き継ぎメモの下書きを作成',handoverTitle:'引き継ぎ案・要確認',newOwner:'引き継ぎ先の候補',question:'質問',questions:['次に何をする？','今の担当者は誰？','いつ確認する？','なぜそう判断した？'],
      cite:'回答の根拠',notFound:'このメモに確認日時はありません。予定を入れる前に担当者に確認してください。',missing:'メモに確認日時の記載はありません。',answer:'メモに基づく回答',
      compare:'比較するメモ',generate:'教訓の候補をまとめる',lesson:'教訓の候補',
      reason:'選んだメモだけを根拠にした提案です。',confirm:'デモ内で確認済みにする',reviewed:'デモ内で確認済み',waiting:'2つ以上の製品を選ぶと教訓の候補をまとめられます。',human:'次の製品にも当てはまるかは、プロジェクトチームが判断します。',
      blank:'引き継ぎ先を選ぶと下書きを作成できます。',notMeasured:'架空のデモです。社内のTeamsのデータや、時間短縮の実測値は使っていません。',shared:'照合したメモ',collapse:'実装と試用範囲',selection:'選択中の製品',
      notes:[
        {name:'チェックリストをリンクで共有する理由',line:'新しく参加したメンバーが、異なる版のチェックリストを見つけました。チームは添付ファイルを転送せず、最新版のリンクを共有することにしました。',next:'現行のチェックリストへのリンクを案件メモに追加する',who:'文書担当者',when:null,why:'添付ファイルの転送で複数の版が残り、使うべき版を判別できなかったため。'},
        {name:'休暇中のレビュー担当',line:'長期休暇に入る担当者が未完了のレビューを記録しましたが、代理担当者を指定していませんでした。調整担当が引き継ぎ先を確認することにしました。',next:'レビューの代理担当者を確認する',who:'プロジェクト調整担当',when:'木曜 14:00',why:'レビューが未完了で、休暇中の担当者が決まっていなかったため。'},
        {name:'次の製品に残す確認方法',line:'前の案件には問題の記録はありましたが、確認方法は残っていませんでした。新しい担当者は、その方法を次の製品のチェックリストに加えることを提案しました。',next:'次の製品で同じ問題を確認する方法を明記する',who:'新しい案件担当者',when:'金曜 09:00',why:'前の案件では問題だけが記録され、確認方法が抜けていたため。'}]
    }
  };
  const modes=['handover','answer','lessons'];
  const lessonBySources={
    en:{'01':'Before someone changes projects or takes leave, check that the handover names a backup and points to the current checklist.','02':'Record why the checklist changed and how the next product team can repeat the check.','12':'For each open issue, record both the next check and who will own it when the first owner is away.','012':'For the next product, make the current source, the next check and its backup owner easy to find in the same project note.'},
    zh:{'01':'換專案或休長假前，確認交接有寫代理人，也附上目前使用的清單連結。','02':'更新清單時，一起留下變更原因，以及下一個產品團隊能照著做的檢查方式。','12':'每個未結項目都寫下下一步要檢查什麼，以及原負責人不在時誰來接。','012':'替下一個產品留下專案筆記時，把目前使用的來源、下一步要做的檢查和代理人寫在一起。'},
    ja:{'01':'異動や長期休暇の前に、引き継ぎメモに代理担当者と現行のチェックリストへのリンクがあるか確認しましょう。','02':'チェックリストを変更した理由と、次の製品でも同じ確認をするための手順を一緒に残しましょう。','12':'未完了の項目ごとに、次に確認することと、不在時の代理担当者を記録しましょう。','012':'次の製品の担当者が同じメモから現行の参照先、次の確認事項、代理担当者を探せるようにしましょう。'}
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
    const values=n=>[n.next,n.who,n.when,n.why];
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
        c.recipients.forEach((person,i)=>add(select,new Option(person,String(i))));select.value=state.owner;add(label,select);add(desk,label,primary(c.create,'build',state.owner===''));
        const result=cell(state.ready?'pa-result':'pa-placeholder');result.dataset.paResult='handover';result.setAttribute('role','status');
        if(state.ready){add(result,strip(noteCode(state.note),c.handoverTitle),rows([[c.labels[3],n.why],[c.labels[0],n.next],[c.newOwner,c.recipients[Number(state.owner)]],[c.labels[2],n.when??c.unknown]]));}else result.textContent=c.blank;add(desk,result);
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
