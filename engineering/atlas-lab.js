/* Anonymous, local illustrations. No customer workspaces, model calls or storage. */
(() => {
  const caseKey = new URLSearchParams(location.search).get('case');
  let lang = 'en', selected = Math.max(0, ['course','assignment','handover'].indexOf(caseKey));
  const initial = () => ({step:0, revised:false, choice:0});
  const states = [initial(), initial(), initial()];
  const t = (en,zh,ja) => ({en,zh,ja}[lang] || en);
  const strings = () => ({
    headline:t('Try the workflow.','親手走一次流程。','ワークフローを体験する。'),
    intro:t('Three short reconstructions. Make a decision in each and see what the next person receives.','三段互動重建。做一個決定，看看下一個接手的人會收到什麼。','3つの短い再現デモです。判断を一つ下し、次の担当者に何が渡るかを見てください。'),
    tabs:[t('Course production','課程製作','講座制作'),t('Assignment review','作業回饋','課題レビュー'),t('Product handovers','產品交接','製品間の引き継ぎ')],
    sample:t('Fictional sample data','虛構示意資料','架空のサンプルデータ'),
    reset:t('Start over','重新開始','最初から'),
    work:t('QQ’s role','QQ 的角色','QQの担当'),
    next:t('Try another case','試另一個案例','別のケースを試す'),
    foot:t('Interactive reconstruction, not a live system.','互動重建，並非正式系統。','操作を再現したデモであり、実際のシステムではありません。'),
  });
  const titles = () => [
    [t('From instructor notes to an approved lesson','從講師筆記到審核完成的教材','講師のメモから承認済みの教材へ'),
     t('An education team wanted help drafting lessons without handing editorial decisions to AI. Here, you play the planner.','課程團隊希望 AI 能協助起稿，但最後的編輯決定要留給人。這次換你當企劃。','講座チームは、編集判断をAIに任せずに下書きを作りたいと考えていました。ここでは企画担当を体験します。'),
     t('Interviewed planners, configured the Notion workflow, connected AI drafting, and trained the team. The team still uses it and reports better drafts.','訪談企劃、設定 Notion、串接 AI 起稿，再測試、培訓與交接。團隊持續使用，並回饋草稿品質提升。','企画担当へのヒアリング、Notionの設定、AIによる下書き、テスト・研修・引き継ぎを担当。チームは利用を継続し、原稿の質が上がったと報告しています。')],
    [t('Keep the learner’s context beside the work','批作業時，學員脈絡就在旁邊','提出物の隣に学習者の背景を置く'),
     t('Assignments used to arrive in messages. Open one sample submission, choose a feedback focus, then return a note the learner can act on.','以前的作業散在訊息裡。打開一份示意作業，選擇回饋重點，再交回一則學員能採取行動的建議。','課題は以前、メッセージで届いていました。サンプルの提出物を開き、講評の観点を選んで学習者に返します。'),
     t('Worked with an independent instructor to build a Notion submission form and review queue, connect learner context to feedback, and hand over operating instructions.','與獨立講師一起建置 Notion 繳交表單和待審清單，把學員脈絡與回饋放回同一筆紀錄，並交付操作說明。','独立講師とNotionの提出フォームとレビュー待ち一覧を作り、学習者の背景と講評を同じレコードにまとめ、運用手順を引き渡しました。')],
    [t('What should the next product inherit?','下一個產品該繼承什麼經驗？','次の製品に何を引き継ぐか'),
     t('Teams keep notes in different formats. Read the notes, assemble a handover, then compare products for a lesson worth reviewing.','團隊記筆記的習慣不同。先看紀錄、整理交接，再跨產品找出值得討論的一條經驗。','チームごとにメモの形式は異なります。記録から引き継ぎをまとめ、製品を横断して次に生かせそうな教訓を抽出します。'),
     t('Piloted company-provided Copilot and Microsoft Teams across three products. I set up scheduled prompts and showed colleagues how to prepare a project handover and compare lessons.','我用公司提供的 Copilot 和 Microsoft Teams 在三個產品間試行，設定定時提示，也帶同事練習整理專案交接和比較跨產品經驗。','会社で利用できるCopilotとMicrosoft Teamsを使い、3製品を対象に試行しました。定期プロンプトを設定し、案件の引き継ぎと製品間の教訓の比較を同僚と一緒に試しました。')]
  ];
  const icons = {
    sheet:'<path d="M5 3.5h11l3 3v14H5z"/><path d="M15 3.5v4h4M8 11h8m-8 3h8m-8 3h5"/>',
    inbox:'<path d="m3 13 3-8h12l3 8v6H3z"/><path d="M3 13h5l2 3h4l2-3h5"/>',
    mesh:'<rect x="2.5" y="3" width="6" height="5" rx="1"/><rect x="15.5" y="3" width="6" height="5" rx="1"/><rect x="9" y="16" width="6" height="5" rx="1"/><path d="M5.5 8v4h13V8m-6.5 4v4"/>'
  };
  const rows = entries => '<ul class="xl-rows">'+entries.map(pair=>'<li><b>'+pair[0]+'</b><span>'+pair[1]+'</span></li>').join('')+'</ul>';
  const para = text=>'<p>'+text+'</p>';
  const note = text=>'<p class="xl-note">'+text+'</p>';
  const btn = (value,title,alt=false)=>'<button type="button" data-xl="'+value+'"'+(alt?' class="xl-alt"':'')+'>'+title+'</button>';
  const choices=(items,choice)=>'<div class="xl-options">'+items.map((v,i)=>'<button type="button" class="xl-choice" aria-pressed="'+(i===choice)+'" data-xl="pick-'+i+'">'+v+'</button>').join('')+'</div>';
  function content(c,s,ui) {
    const a=ui.next;
    if(c===0) {
      const rail=[t('Source notes','講師筆記','講師のメモ'),t('Planner review','企劃審稿','企画担当の確認'),t('Shared library','共用資料庫','共有ライブラリ')];
      if(s.step===0) return [rail,t('Instructor brief','講師素材','講師の資料'),t('Lesson: give useful feedback','示範課：如何給有用的回饋','サンプル講座：役立つフィードバック'),
        rows([[t('Goal','目標','目標'),t('Help beginners turn an observation into a useful suggestion.','幫助初學者把觀察轉成具體建議。','初心者が観察を具体的な提案に変えられるようにする。')],[t('Working notes','講師筆記','メモ'),t('Name what you noticed; explain why it matters; suggest one change.','說出觀察到什麼、為何重要，然後建議一個改動。','気づいた点、その理由、変更案を一つ挙げる。')]]),btn('advance',t('Preview AI draft','預覽 AI 草稿','AI下書きを見る'))];
      if(s.step===1) return [rail,t('Editorial checkpoint','人工審核','編集チェック'),s.revised?t('Revised draft','修訂後草稿','修正後の下書き'):t('Draft awaiting review','草稿待審','確認待ちの下書き'),
        para(s.revised?t('“Your example makes the problem clear. Add one sentence showing what the learner should try next.”','「你的例子讓人了解問題。可以再加一句，說明學員下一步能怎麼做。」','「例から問題点が伝わります。学習者が次に試せることを一文加えてください。」'):t('“Good feedback tells the learner what to improve.”','「好的回饋會讓學員知道哪裡需要改善。」','「よいフィードバックは、改善すべき点を学習者に伝えます。」'))+note(s.revised?t('Planner’s request applied: show a concrete example.','已回應企劃修訂要求：補上一個具體例子。','企画担当の修正依頼「具体例を入れる」を反映。'):t('Planner’s question: could a beginner act on this sentence?','企劃的判斷點：初學者看到這句話，知道要如何行動嗎？','判断のポイント：この一文を読んだ初心者は、次の行動がわかるでしょうか。')),
        btn('advance',t('Approve for library','核准並收錄','承認して登録'))+(!s.revised?btn('revise',t('Request an example','要求補範例','具体例を依頼'),true):'')];
      return [rail,t('Library record','資料庫紀錄','ライブラリの記録'),t('Approved lesson','已核准的教材','承認済みの教材'),rows([[t('Item','教材','教材'),t('Giving useful feedback','如何給有用的回饋','役立つフィードバック')],[t('Version','版本','版'),s.revised?t('Revised draft with example','有範例的修訂稿','具体例を加えた修正版'):t('Original draft','原始草稿','初稿')],[t('Status','狀態','状態'),t('Planner approved; ready for reuse.','企劃已核准，可供團隊重用。','企画担当が承認。チームで再利用可能。')]]),btn('next',a)];
    }
    if(c===1) {
      const rail=[t('Intake','繳交','提出'),t('Review','講評','レビュー'),t('Feedback','回饋','講評を返す')];
      const options=[t('Audience','讀者定位','読者設定'),t('Next action','下一步','次の行動')];
      const messages=[t('Name the first-time writer you are addressing in the opening line.','請在開頭點出你想幫助哪一種寫作新手。','冒頭で、どんな書き手を対象にするのか明示してみましょう。'),t('End with one exercise the reader can try after finishing the post.','在文末加上一個讀者看完就能做的小練習。','読み終えた読者がすぐ試せる練習を、末尾に一つ加えてみましょう。')];
      if(s.step===0) return [rail,t('Submission queue','作業待審清單','レビュー待ち'),t('One submission ready to review','一份待審作業','提出物が1件あります'),rows([[t('Assignment','作業','課題'),t('Plan a first post','規劃第一篇貼文','最初の投稿を企画する')],[t('Submitted','繳交內容','提出内容'),t('A sample content plan, linked by the learner.','學員提交的示意內容企劃連結。','学習者が提出した企画案へのリンク。')]]),btn('advance',t('Open submission','打開作業','提出物を開く'))];
      if(s.step===1) return [rail,t('Instructor view','講師視角','講師の画面'),t('Review the plan in context','在脈絡中看企劃','背景を踏まえてレビュー'),rows([[t('Learner','學員背景','学習者'),t('New writer preparing a first public post.','準備第一次公開發文的寫作新手。','初めての公開投稿を準備している書き手。')],[t('Their question','學員提問','質問'),t('“Is the intended reader clear enough?”','「讀者定位有夠清楚嗎？」','「誰に向けた文章か伝わりますか？」')]])+para(t('Choose a feedback focus:','選一個回饋重點：','講評の観点を選択：'))+choices(options,s.choice)+note(messages[s.choice]),btn('advance',t('Return this feedback','送回這則回饋','この講評を返す'))];
      return [rail,t('Returned to learner','已回饋給學員','学習者に返却済み'),options[s.choice],para(messages[s.choice])+note(t('The feedback stays with the original submission.','回饋保留在原作業紀錄裡。','講評は元の提出レコードに残ります。')),btn('next',a)];
    }
    const rail=[t('Working notes','團隊筆記','作業メモ'),t('Handover','交接摘要','引き継ぎ'),t('Shared lesson','跨產品經驗','共通の教訓')];
    const topics=[t('Product A','產品 A','製品 A'),t('Product B','產品 B','製品 B'),t('Product C','產品 C','製品 C')];
    const notes=[t('Update prepared. Who owns the next check?','更新已備妥。下一個檢查由誰負責？','更新を準備済み。次の確認は誰が担当？'),t('Next check: repeat the sample run. Owner not recorded.','下一步：重跑示例。尚未記下負責人。','次はサンプルを再実行。担当は未記入。'),t('Owner listed. Still waiting for the review date.','已有負責人，還在等審查日期。','担当は記載済み。レビュー日を待っている。')];
    const briefs=[t('Confirm the owner before the next check.','進行下一次檢查前，先確認負責人。','次の確認までに担当を決める。'),t('Assign an owner to repeat the sample run.','指派一位負責人重跑示例。','再実行する担当を決める。'),t('Ask the owner to confirm the review date.','請負責人確認審查日期。','担当者にレビュー日の確認を依頼する。')];
    if(s.step===0) return [rail,t('Product notebook','產品工作筆記','製品別メモ'),t('Pick a note to hand over','選一則筆記來交接','引き継ぐメモを選ぶ'),choices(topics,s.choice)+note(notes[s.choice]),btn('advance',t('Assemble handover','整理交接摘要','引き継ぎをまとめる'))];
    if(s.step===1) return [rail,t('Handover brief','交接摘要','引き継ぎ概要'),topics[s.choice],rows([[t('Source','原始紀錄','元のメモ'),notes[s.choice]],[t('Follow-up','待辦','次の対応'),briefs[s.choice]]]),btn('advance',t('Compare all three','交叉檢視三項產品','3製品を照合する'))];
    return [rail,t('Candidate lesson','經驗候選','教訓の候補'),t('Carry the owner and next check together','交接時，同時記下負責人和下一個檢查點','担当と次の確認事項をセットで残す'),rows(topics.map((v,i)=>[v,notes[i]]))+note(t('A suggestion for a person to review, not a verified product improvement.','待人員確認的建議，不是已驗證的產品改善。','人が確認するための提案であり、実証済みの製品改善ではありません。')),btn('next',a)];
  }
  function show(focus) {
    const el=document.getElementById('lab'); if(!el)return;
    const u=strings(), s=states[selected], x=titles()[selected], [rail,tag,head,body,controls]=content(selected,s,u);
    el.innerHTML='<div class="xl-shell"><p class="xl-kicker">Workflow Lab</p><h2>'+u.headline+'</h2><p class="xl-intro">'+u.intro+'</p><div class="xl-tabbar" role="group" aria-label="'+t('Cases','選擇案例','ケース選択')+'">'+u.tabs.map((v,i)=>'<button class="xl-tab" type="button" data-xl="case-'+i+'" aria-pressed="'+(i===selected)+'">'+v+'</button>').join('')+'</div><div class="xl-board"><div class="xl-toolbar"><span class="xl-key">'+u.sample+'</span><button type="button" class="xl-reset" data-xl="reset">'+u.reset+'</button></div><div class="xl-main"><div class="xl-side"><h3>'+x[0]+'</h3><p>'+x[1]+'</p><div class="xl-owner"><b class="xl-key">'+u.work+'</b><p>'+x[2]+'</p></div></div><div class="xl-stage"><ol class="xl-rail">'+rail.map((v,i)=>'<li data-done="'+(i<s.step)+'" '+(i===s.step?'aria-current="step"':'')+'>'+v+'</li>').join('')+'</ol><div class="xl-paper"><div class="xl-paper-head"><span class="xl-icon" aria-hidden="true"><svg viewBox="0 0 24 24">'+icons[['sheet','inbox','mesh'][selected]]+'</svg></span><span class="xl-key">'+tag+'</span></div><h4 tabindex="-1">'+head+'</h4>'+body+'</div><div class="xl-actions">'+controls+'</div></div></div><div class="xl-foot">'+u.foot+'</div></div></div>';
    if(focus){const node=focus==='head'?el.querySelector('h4'):el.querySelector('[data-xl="'+focus+'"]'); if(node)node.focus({preventScroll:true});}
    el.onclick=e=>{
      const b=e.target.closest('button[data-xl]');if(!b||!el.contains(b))return;
      const v=b.dataset.xl;let dest='head';
      if(v.startsWith('case-')){selected=Number(v.slice(5));dest=v;}
      else if(v.startsWith('pick-')){s.choice=Number(v.slice(5));dest=v;}
      else if(v==='reset'){states[selected]=initial();dest='reset';}
      else if(v==='advance'){s.step=Math.min(s.step+1,2);}
      else if(v==='revise'){s.revised=true;}
      else if(v==='next'){selected=(selected+1)%3;dest='case-'+selected;}
      show(dest);
    };
  }
  window.renderLab=(value='en')=>{lang=String(value).startsWith('zh')?'zh':String(value).startsWith('ja')?'ja':'en';show();};
})();
