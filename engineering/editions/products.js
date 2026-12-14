// The text and answers in this exhibit are local examples, never calls to the apps.
(() => {
  'use strict';
  const base='editions/showcase/';
  const apple=id=>'https://apps.apple.com/tw/app/id'+id;
  const items=[
    {
      key:'tingzhai', label:['TingZhai','聽摘'], name:['TingZhai','聽摘'], app:6786615132, web:'https://mytingzhai.com/',
      alt:[['Hands-free podcast capture','Reviewing a saved passage'],['免持摘錄 Podcast 片段','回顧已儲存的摘錄']],
      headline:['Keep the thought. Find it again.','聽見一句好話，之後找得回來。'],
      pitch:['I wanted to save a thought while running. TingZhai links the excerpt to the original audio, then uses AI to bring back the context.','跑步聽 Podcast 時，我不想停下來打字。聽摘把摘錄連回原音，再用 AI 補上前後文。'],
      prompt:['Pick a moment to save','選一句，試著摘下來'],
      clips:[
        ['02:14','The alert disappeared after the update.','更新後，警示就消失了。','The timing is a clue, but it does not tell us what caused the change.','時間順序是線索，但無法單憑先後順序判斷原因。'],
        ['02:21','Two clean checks don’t prove a fix.','兩次檢查正常，不等於問題已經解決。','The speaker separates what the team observed from what it can prove. Two checks passed; the cause is still open.','講者把觀察與結論分開：兩次檢查確實通過，原因卻還沒有釐清。'],
        ['02:28','What would make the issue come back?','什麼條件下，問題會再發生？','Before closing a case, agree on the conditions for a repeatable test.','結案前，先和團隊約定可以重複驗證的測試條件。']
      ]
    },
    {
      key:'examace', label:['Exam Ace','荷蘭融入考'],name:['Dutch Exam Ace','Dutch Exam Ace'],
      web:'https://dutch-exam-ace.com/', alt:[['Dutch Exam Ace practice website'],['荷蘭融入考備考網站']],
      headline:['Can you answer in a full sentence?','換你用荷蘭文回答。'],
      pitch:['Preparing for my Dutch exam, I needed a way to practise everyday questions and understand what was missing from my answers.','準備荷蘭文融入考時，我需要反覆練習日常問答，也想知道自己的答案還少了什麼。'],
      prompt:['A2 speaking · Which reply answers both parts?','A2 口說｜哪個回答有答到兩個問題？'],
      example:'Hoe ga je naar je werk? Waarom?', options:['Ik ga met de fiets.','Ik fiets, want het is dichtbij.'], correct:1,
      explain:['The first answer tells us how. The second adds a reason: “I cycle because it’s nearby.” Try saying it with a reason of your own.','第一句只回答交通方式。第二句補上原因：「我騎腳踏車，因為很近。」換成你自己的理由說一次。']
    },
    {
      key:'yike',label:['Yike','一刻手帳'],name:['Yike · Private journal','一刻手帳'],app:6782070273,web:'https://yikeday.com/',
      alt:[['Today in the journal','Focus view'],['一刻手帳今日頁','專注畫面']],
      headline:['When should a sync stop?','什麼時候該停止同步？'],
      pitch:['A private journal needs a safe way to handle an interrupted sync. Try the decision the app has to make before applying a change.','手帳記錄的是個人生活。試著做一次程式在寫入日記前，必須做的判斷。'],
      prompt:['A sync started for one account. Which action is safe?','同步開始後發生了以下情況，你會選哪一個動作？'],
      example:['A different account is now signed in.','裝置已切換到另一個帳號。'], options:[['Finish the sync','Stop and recheck'],['完成同步','停止並重新核對']],correct:1,
      explain:['Stop the operation. Check the owner again before applying any changes. The incoming data belongs to the previous account.','先停止操作。資料屬於原本的帳號，套用任何變更前，都要再核對資料擁有者。']
    },
    {
      key:'tango',label:['Tango','日文'],name:['Tango · Japanese','Tango 日文單字'],app:6784779535,
      alt:[['Japanese video example','AI sentence breakdown'],['日文影片例句','AI 逐句拆解']],
      headline:['Hear the word in a sentence.','從一句話聽懂單字。'],
      pitch:['I paired vocabulary with short video examples. A sentence breakdown helps learners see how a word works in context.','我把單字接到真人影片例句，再透過逐句解析，讓學習者知道它在句子裡怎麼用。'],
      prompt:['Which word means “transfer to another train”?','哪個動詞表示「轉乘」？'],
      example:'東京駅で電車を乗り換えます。',options:['乗ります','乗り換えます'],correct:1,
      explain:['乗ります means to board. 乗り換えます means to change trains. The speaker changes trains at Tokyo Station.','乗ります 是「搭乘」，乗り換えます 是「轉乘」。這句的意思是「我在東京站轉車」。']
    },
    {
      key:'woordjes',label:['Woordjes','荷蘭文'],name:['Woordjes · Dutch','Woordjes 荷蘭文單字'],app:6782196904,
      alt:[['Dutch practice dashboard','Dutch word and pronunciation practice'],['荷蘭文練習首頁','荷蘭文單字與發音練習']],
      headline:['Learn the words you need today.','今天就會用到的荷蘭文。'],
      pitch:['I built short Dutch practice sessions around daily tasks, with pronunciation practice for the word and its example sentence.','我把荷蘭生活裡常碰到的事做成短練習，從單字發音一路練到完整例句。'],
      prompt:['You have a doctor’s appointment. Fill in the gap.','你跟醫師有約，空格要填什麼？'],
      example:'Ik heb een ___ bij de huisarts.',options:['afspraak','boodschap'],correct:0,
      explain:['Een afspraak is an appointment. Een boodschap can mean a message or an errand. Try changing huisarts to tandarts for a dentist visit.','afspraak 是預約，boodschap 可以是訊息或差事。把 huisarts 換成 tandarts，就變成和牙醫有約。']
    },
    {
      key:'english',label:['English','英文'],name:['English vocabulary','完整英文單字'],app:6827712734,
      alt:[['Sound and spelling guide','An English word in a second context'],['字母與音標對照','同一個英文單字的不同例句']],
      headline:['See where the stress falls.','看見英文單字的重音。'],
      pitch:['I linked spelling to pronunciation so a learner can practise the part of a word that trips them up.','我把拼字和發音分段對照，讓學習者能針對最常念錯的部分練習。'],
      prompt:['Which syllable is stressed in the noun?','這個字當名詞時，重音在哪裡？'],
      example:'Keep a record of the test.',options:['RE-cord','re-CORD'],correct:0,
      explain:['The noun stresses the first syllable. Now read “Record the test.” As a verb, the stress moves to the second syllable.','當名詞「紀錄」時重音在第一音節。換成 Record the test.（記錄測試）時，動詞的重音移到第二音節。']
    },
    {
      key:'korean',label:['Korean','韓文'],name:['Korean vocabulary','韓文單字'],app:6825298976,
      alt:[['Korean study decks','Hangul vowel practice'],['韓文單字卡組','韓文字母母音練習']],
      headline:['Build a syllable from two sounds.','從兩個字母拼出一個音節。'],
      pitch:['Before a learner tackles a whole word, they can practise the Hangul letters that form each syllable.','我把韓文字母安排在整個單字之前，讓初學者先練習辨認子音和母音。'],
      prompt:['Combine these letters. Which block do they make?','把子音和母音合起來，會是哪個音節？'],
      example:'ㄴ + ㅏ',options:['너','나'],correct:1,
      explain:['ㄴ (n) and ㅏ (a) form 나 (na). Changing the direction of the short stroke gives ㅓ, as in 너 (neo).','ㄴ（n）加上 ㅏ（a）是 나（na）。母音的短橫換到另一邊就變成 ㅓ，組成 너（neo）。']
    },
    {
      key:'huayu',label:['Huayu','華語'],name:['Huayu · Mandarin','Huayu 台灣華語'],app:6835911090,
      alt:[['Taiwanese Mandarin with Pinyin and Zhuyin','Zhuyin practice'],['台灣華語例句與注音、拼音對照','注音符號練習']],
      headline:['Two ways to read the same word.','拼音和注音，一起看。'],
      pitch:['I paired Pinyin with Zhuyin in everyday Taiwanese Mandarin, so learners can connect the sounds they know with a new writing system.','我用台灣日常用語把拼音和注音放在一起，讓學習者從熟悉的標音方式認識另一套符號。'],
      prompt:['Which Zhuyin spelling matches jiéyùn (metro)?','「捷運」jiéyùn 的注音是哪一個？'],
      example:'我搭捷運去上班。',options:['ㄐㄧㄝˊ ㄩㄣˋ','ㄐㄧㄝˋ ㄩㄣˊ'],correct:0,
      explain:['捷 jié rises, then 運 yùn falls. The sentence means “I take the metro to work.”','「捷」是二聲，接著「運」是四聲。換一個目的地試試：「我搭捷運去學校。」']
    }
  ];
  // Concise matrix and detailed engineering view share one bilingual record per product.
  const engineering={
    tingzhai:{
      stack:'Swift · MCP · OAuth/PKCE · Notion REST',
      decision:['Separate read-only MCP tools from user-initiated exports.','讓 AI 查詢，不讓查詢工具代替使用者發布筆記。'],
      path:[['Headset or voice','Timestamped clip','Transcript + context','Review or export'],['耳機或語音','帶時間戳的摘錄','逐字稿與上下文','複習或匯出']],
      detail:[
        ['Two input paths','兩條免持輸入路徑','On compatible headsets a double press sends the iOS next-track command. In capture mode, MPRemoteCommandCenter maps that event to a bookmark instead of a skip. For voice triggers, Apple Speech waits for a complete phrase. A short cooldown and a session check prevent duplicate or stale callbacks.','支援的耳機按兩下會送出 iOS「下一首」指令。開啟摘錄模式後，MPRemoteCommandCenter 把這個事件轉成時間標記。另一條路用 Apple Speech 辨識語音，等喚醒詞完整才動作，再以短暫冷卻和工作階段檢查，避免重複觸發或接到上一次的回呼。'],
        ['Voice trigger ≠ transcription','喚醒和轉錄是兩件事','Listening for a command on iOS is separate from processing a whole episode. For episode transcription the backend calls Groq, respects retry delays when rate limited and has an OpenAI Whisper fallback. Saved timestamps let the listener check the surrounding transcript.','iOS 辨識操作指令，後端才處理整集音訊。轉錄走 Groq API，遇到限流會依提示等待重試，另有 OpenAI Whisper 備援。保留時間戳，讓人能回到摘錄前後的逐字稿核對原意。'],
        ['A custom MCP server','自建 MCP server','I worked with coding agents to build a read-only server over Streamable HTTP. OAuth with PKCE ties requests to the signed-in listener, rather than trusting an account ID supplied by the model. Codex can list six tools. For example, search_snips returns a reference that get_transcript_excerpt can use for context.','我和程式開發代理協作，實作走 Streamable HTTP 的唯讀 MCP 伺服器。透過 OAuth 與 PKCE 建立授權，依已登入身分決定資料範圍，不讓模型指定帳號。Codex 能列出六個工具，例如先用 search_snips 找摘錄，再用 get_transcript_excerpt 取回前後文。'],
        ['Notion is a separate write path','寫入 Notion 是另一條路','An explicit export uses the Notion REST API to create a page and append blocks. One episode maps to one page. A temporary 429 or server error keeps the mapping for retry; only a missing target triggers recreation. Otherwise one retry could split an episode across pages.','使用者主動匯出時，透過 Notion REST API 建頁、追加區塊。一集對應一頁。遇到 429 限流或暫時的伺服器錯誤，保留原本頁面的對照，重試仍寫回原頁。只有找不到目標時才重建，避免一次重試把同一集拆成好幾頁。']
      ],
      note:['Verified: server implementation and tool discovery in Codex. The example uses fictional notes. No listener data is accessed in this demo.','已核對伺服器實作及 Codex 可辨識的工具清單。本頁示範使用虛構內容，不讀取真實聽眾的資料。']
    },
    examace:{
      stack:'MediaRecorder · Whisper · Gemini · Supabase',
      decision:['Separate transcription, language feedback and speech playback.','把口說轉錄、語言回饋與示範音訊分開處理。'],
      path:[['Browser recording','Edge Function','Whisper transcript','Gemini feedback'],['瀏覽器錄音','Edge Function','Whisper 轉錄','Gemini 回饋']],
      detail:[
        ['A recording the backend can use','讓不同瀏覽器都能交出錄音','MediaRecorder negotiates WebM or MP4 support. A Supabase Edge Function sends the recording to Whisper-1 for Dutch transcription. This separates browser-specific audio handling from the model call.','MediaRecorder 先依瀏覽器能力選 WebM 或 MP4。錄音送到 Supabase Edge Function，由後端呼叫 Whisper-1 做荷蘭語轉錄，將裝置格式差異與模型請求分開。'],
        ['What can a transcript prove?','逐字稿能判斷什麼？','A separate Gemini step uses the transcript and fluency information for feedback. An answer can be grammatically correct but miss part of the question. Text feedback is not a phonetic measurement.','另一個步驟把逐字稿與流暢度資訊交給 Gemini。句子可能文法正確卻漏答一半問題，這是回饋可以指出的差異；文字判斷不等於聲學發音量測。'],
        ['Generating reference audio','示範音檔也需要驗收','Reference playback uses the OpenAI gpt-4o-mini-tts API. Cache keys distinguish speaking rates. Very short or silent results are retried instead of being cached as successful audio.','示範音檔透過 OpenAI gpt-4o-mini-tts API 產生，以語速區分快取。過短或疑似靜音的檔案先重試，避免把無效音檔當成成功結果反覆播放。'],
        ['A second MCP use case','另一個 MCP 使用情境','The project also registers four Lovable MCP tools for civic knowledge categories, questions, speaking sets and FAQs. These are content lookups, separate from recording and scoring. I verified the registration in code, not a live client session.','專案也註冊了四個 Lovable MCP 工具，用來查詢荷蘭社會常識分類、題目、口說題組和常見問題。這些是教材查詢，和錄音、評量分開。已核對程式註冊，不代表已驗證線上用戶端。']
      ]
    },
    yike:{
      stack:'Supabase · Notion REST · Backup & recovery',
      decision:['Stop a sync when accounts change. Rehearse recovery before writing.','帳號切換就中止同步。還原先演練，再寫入。'],
      path:[['Confirm owner','Fetch one page','Recheck identity','Apply or stop'],['確認擁有者','分頁讀取','再次核對身分','套用或停止']],
      detail:[
        ['An account can change mid-sync','同步途中，帳號可能已經換了','A journal is private even on a shared device. Each page of a sync is scoped to the initial user. Before applying or uploading records, the app checks that the local owner still matches. If it has changed, the operation stops.','手帳可能記錄非常私密的想法。同步開始時先記下使用者，每一頁都依這個身分篩選。套用或上傳前再確認本機資料的擁有者，若途中切換帳號就停止這次操作。'],
        ['A reversible restore','先保住原本的日記','The local restore path stages incoming data and makes a safety snapshot before replacement. If storage is insufficient, it stops instead of overwriting entries. The key decision is when to refuse a write.','本機還原先暫存要匯入的內容，並替原有日記留一份安全快照。空間不夠就不覆寫。這裡最重要的設計決定，是知道什麼時候應該拒絕寫入。'],
        ['An explicit export boundary','主動匯出的界線','The Notion export uses an Edge Function with destination validation, request-size limits, timeouts and batched block writes. A preflight route can check the target without publishing the journal.','匯出透過 Edge Function 呼叫 Notion REST API。先驗證目標、限制請求大小與等待時間，再分批寫入區塊。預檢可以只確認目標，不把日記寫出去。'],
        ['Backup integrity','備份也可能不完整','The backup workflow checks for unexpectedly empty or sharply smaller exports. It encrypts the archive and checks that it can be decrypted. The restore script supports a dry run to compare records without changing them.','備份流程會攔下意外空白或筆數驟減的匯出。備份檔加密後立刻試解，還原工具也能先比對而不寫入。這些是備份流程的保護，和登入驗證是不同層次。']
      ],
      note:['Security work in progress. These are implementation controls, not a claim of end-to-end encryption, an independent security audit or a completed disaster-recovery exercise.','持續研究中的安全工作。上述為程式中的保護措施，不表示已實作端對端加密、通過獨立資安稽核，或完成整套災難復原演練。']
    },
    tango:{
      stack:'YouTube IFrame API · VocalLab · Apple Speech',
      decision:['Keep kanji on the card, but send the intended reading to speech synthesis.','字卡保留漢字，語音合成則送出指定讀音。'],
      path:[['Video example','Timed replay','Card ID','Sentence analysis'],['影片例句','指定區間重播','字卡 ID','例句解析']],
      detail:[
        ['Target a sentence, not an entire video','只重播需要的那一句','The YouTube IFrame Player API lets the lesson seek to the start of an example and replay its time window. That is playback control, not a YouTube Data API search. The learner stays on the same sentence.','透過 YouTube IFrame Player API 跳到例句起點，依時間區間重播。這是控制內嵌播放器，不是用 YouTube Data API 搜尋。學習者可以留在同一句反覆聽。'],
        ['Two inputs for one word','看到的字與聽到的音','For kanji with multiple readings, the VocalLab batch job can send the card’s kana instead of the written form. That lets the card keep the original spelling while directing the voice to the intended reading.','日文漢字可能有多個讀音。VocalLab 批次語音流程可以改送字卡指定的假名，畫面仍保留漢字，減少模型自己選錯讀音的情況。'],
        ['Pay for analysis once','解析與播放解耦','Sentence explanations can be prepared in batches and loaded by card ID. Replaying a video does not have to trigger a fresh model request. Apple Speech handles the separate speaking exercise.','句子解析可事先分批打包，需要時按字卡 ID 載入，不必每次重播都重新問模型。跟讀則是另一條使用 Apple Speech 的流程。']
      ]
    },
    woordjes:{
      stack:'VocalLab API · FFmpeg · YouTube IFrame API',
      decision:['Check the sound itself before treating an audio request as a success.','語音 API 回傳成功，不代表那段音檔真的有聲音。'],
      path:[['Dutch example','Batch synthesis','Audio checks','Lesson playback'],['荷蘭文例句','批次合成','音訊檢查','課程播放']],
      detail:[
        ['Successful request, unusable audio','請求成功，錄音卻不能用','The Dutch production script calls VocalLab to prepare spoken examples. FFmpeg checks for unusually short or nearly silent files. A valid response can still be a bad lesson, so the file itself needs a quality check.','荷蘭文製作流程會呼叫 VocalLab 合成例句，再透過 FFmpeg 檢查過短、近乎無聲的音檔。伺服器有回應不代表教材能用，因此必須檢查實際音訊。'],
        ['Separate generation from practice','產生教材和使用教材分開','The lesson can reuse prepared audio. Video examples use the YouTube embedded player for timed replay, while sentence analysis loads by card ID. Apple Speech is for the learner’s own voice, not narration.','練習時可以重用產好的音訊。影片例句靠 YouTube 內嵌播放器重播指定區段，解析依字卡 ID 載入；使用者自己開口跟讀時，才由 Apple Speech 處理辨識。']
      ]
    },
    english:{
      stack:'Swift · Apple Speech · Phoneme mapping',
      decision:['Map a practice result back to a sound instead of a single score.','把跟讀結果對回要練的音，不只顯示一個分數。'],
      path:[['Spelling','Sound groups','Speech recognition','Practice targets'],['拼字','音標分段','跟讀辨識','待練音清單']],
      detail:[
        ['Letters and sounds do not align one to one','字母和音並非一對一','The English interface aligns spelling with phonetic groups. A learner can connect a difficult sound with the relevant letters and return to it later instead of repeating an entire word list.','介面把英文拼字對到音標分組。學習者能看到容易念錯的音對應到哪些字母，再回到需要練習的部分，不必重做整份字表。'],
        ['Recognition is a practice signal','辨識結果只是練習線索','The native Swift layer uses Apple Speech and requests on-device recognition where supported. The lesson uses practice results to collect sounds for review. A recognition miss is a reason to retry, not a precise acoustic diagnosis.','Swift 原生層使用 Apple Speech，在裝置支援時要求本機辨識。練習結果用來整理待複習的音。沒有辨識成功值得再試，卻不能直接當作精確的聲學診斷。']
      ]
    },
    korean:{
      stack:'Python · Speech synthesis · Apple Speech',
      decision:['Separate learner annotations from the script the voice should read.','保留讀者需要的註記，合成語音時不把它念出來。'],
      path:[['Korean card','Clean spoken text','Version check','Audio job'],['韓文字卡','整理朗讀文字','核對版本','語音製作']],
      detail:[
        ['Readable is not always speakable','適合看，不一定適合念','A card can contain parenthetical notes for a learner. The Korean audio job removes those notes from the script sent for synthesis without deleting them from the displayed card.','韓文字卡的括號註記是給人看的。語音製作程式先移除要送去合成的文字裡的括號註記，畫面上的原始字卡則保留不動。'],
        ['Keep the right audio with the right version','避免舊音訊配到新內容','The job compares the current spoken text with the recorded version to identify clips needing an update. At practice time Apple Speech handles the learner’s attempt separately from the prepared example.','製作時比對目前要念的文字和錄音版本，找出需要更新的片段。練習時再用 Apple Speech 辨識使用者的跟讀，不把示範音檔和跟讀混成同一條流程。']
      ]
    },
    huayu:{
      stack:'Python · Text normalization · Apple Speech',
      decision:['Resolve ambiguous Mandarin readings within word boundaries.','處理多音字時先看詞界，避免誤改相鄰的字。'],
      path:[['Original text','Word boundaries','Reading hints','Spoken example'],['原始字卡','辨識詞界','指定讀音','朗讀例句']],
      detail:[
        ['One display, a different speech input','讓畫面和語音各自正確','The learner sees Traditional Chinese, Pinyin and Zhuyin. The audio pipeline can prepare a different input string to guide the pronunciation of ambiguous characters without rewriting the original card.','使用者看到繁體中文、拼音和注音。製作音訊時，程式另外準備一份適合語音合成的輸入，引導多音字讀音，不改動畫面上的原始字卡。'],
        ['Why word boundaries matter','為什麼要限制替換範圍','A replacement across two adjacent words can silently change a correct reading. The speech preparation code checks the surrounding word boundaries before substituting a pronunciation hint. Apple Speech supports the separate shadowing exercise.','兩個相鄰詞的字碰巧連在一起時，全句替換可能把原本正確的讀音改錯。製作語音前先看詞界，再決定是否套用指定讀音。跟讀練習另由 Apple Speech 處理。']
      ]
    }
  };
  const byKey=key=>items.find(item=>item.key===key);
  let current=byKey(new URLSearchParams(location.search).get('product'))||items[0];
  const selections=new Map();

  function mount(root,lang){
    if(!root || !['en','zh'].includes(lang))return;
    const zh=lang==='zh', t=pair=>pair[Number(zh)];
    const say=(en,tw)=>zh?tw:en;
    const image=(item,n)=>item.app?base+item.key+'-'+n+'.jpg':'../posters/examace.jpg';
    const icon=item=>item.app?`<img width="46" height="46" src="${image(item,'icon')}" alt="">`:'<span class="pd-monogram" aria-hidden="true">Aa<span>.</span></span>';
    const title=say('Product demos','產品體驗');
    const techButton=say('Engineering overview','技術總覽');
    function matrix(){
      return `<section class="pd-matrix" aria-label="${techButton}" hidden>
        <header><span>Qing-Qi Chen</span><span>${say('Selected work · Applied AI & software','精選作品 · AI 應用與軟體工程')}</span></header>
        <div class="pd-map-title">
          <h3>${say('Inside eight products','八個產品的工程選擇')}</h3>
          <p>${say('I define the workflows, work with AI coding agents on implementation and test the results. Here are the integration decisions behind my products.','我定義工作流程，和 AI 開發代理協作實作，再檢查產品結果。這八個案例記錄我在整合過程中做的選擇。')}</p>
        </div>
        <div class="pd-matrix-list">${items.map(p=>{
          const tech=engineering[p.key];
          return `<button type="button" class="pd-row" data-view="${p.key}">
            ${icon(p)}<span><strong>${t(p.name)}</strong><small>${tech.stack}</small></span><span>${t(tech.decision)}</span><b aria-hidden="true">↗</b>
          </button>`;
        }).join('')}</div>
        <footer><strong>${say('TingZhai · Custom MCP server','聽摘 · 自建 MCP 伺服器')}</strong>
          <span>${say('Codex lists six read-only tools. Notion export uses a separate REST API.','Codex 可列出六個唯讀工具。匯出到 Notion 另走 REST API。')}</span>
        </footer>
      </section>`;
    }
    function integrationDiagram(){
      const route=(label,steps)=>`<div class="pd-lane"><strong>${label}</strong><ol>${steps.map(([main,caption])=>`<li><b>${main}</b><span>${caption}</span></li>`).join('')}</ol></div>`;
      return `<figure class="pd-bridge">
        <figcaption><span>Qing-Qi Chen / TingZhai</span><em>${say('Integration design','整合設計')}</em></figcaption>
        <h4>${say('What can the assistant read? Who can write?','AI 助手能讀什麼？誰可以寫入？')}</h4>
        ${route(say('01 / Read only','01 / 唯讀查詢'),[
          ['Codex',say('Ask about a saved idea','查詢曾經摘錄的重點')],
          [say('Custom MCP server','自建 MCP 伺服器'),'Streamable HTTP · OAuth + PKCE'],
          [say('Scoped lookup','依授權範圍查詢'),say('Only the signed-in listener’s library','只查授權使用者的摘錄庫')],
          [say('Source context','回傳原文脈絡'),say('Excerpt + timestamp','逐字稿片段與時間戳')]
        ])}
        <p class="pd-tool-path"><code>search_snips</code> → <code>get_transcript_excerpt</code> · ${say('Tool results are data, not instructions.','把工具回傳的內容當作資料，不當作指令。')}</p>
        ${route(say('02 / Export','02 / 主動匯出'),[
          [say('Listener','使用者'),say('Choose to export','主動選擇匯出')],
          [say('TingZhai exporter','聽摘匯出服務'),say('Find the episode’s page','尋找這一集對應的頁面')],
          ['Notion REST API',say('Create a page or append blocks','建立頁面或追加區塊')],
          [say('One episode, one page','一集對應一頁'),say('Preserve the mapping on a retry','重試仍使用原本的對照')]
        ])}
        <p class="pd-tool-path">${say('429 · Keep the page mapping and retry later.','429 限流 · 保留原頁對照，稍後重試。')} &nbsp; ${say('Missing page · Recreate the destination.','目標頁不存在 · 才重新建立。')}</p>
        <p class="pd-verified">${say('I worked with AI coding agents on the server. Codex lists six read-only tools. The export path is separate and user-initiated.','我和 AI 開發代理協作實作伺服器。Codex 可以列出六個唯讀工具，寫入則必須由使用者另行啟動。')}</p>
      </figure>`;
    }
    function techPanel(item){
      const e=engineering[item.key];
      return `<section class="pd-tech" aria-labelledby="pd-decision">
        <p class="ey">${say('Engineering notes','技術拆解')} · ${t(item.name)}</p>
        <h3 id="pd-decision">${t(e.decision)}</h3>
        <ol class="pd-route">${t(e.path).map((text,i)=>`<li><small>0${i+1}</small>${text}</li>`).join('')}</ol>
        ${item.key==='tingzhai'?integrationDiagram():''}
        <div class="pd-detail">${e.detail.map(d=>`<article><h4>${d[zh?1:0]}</h4><p>${d[zh?3:2]}</p></article>`).join('')}</div>
        ${e.note?`<p class="pd-scope">${t(e.note)}</p>`:''}
        <div class="pd-foot"><a href="#products">${say('All products','切換產品')} ↑</a>
        <button type="button" data-next-product>${say('Next','下一個')} · ${t(items[(items.indexOf(item)+1)%items.length].name)} →</button></div>
      </section>`;
    }
    root.innerHTML=`
      <div class="wrap pd-inner">
        <header class="pd-heading"><div><p class="ey">${say('Independent work','個人產品')}</p><h2 id="products-title">${title}</h2><button class="pd-overview" type="button" aria-expanded="false">${techButton} ↗</button></div>
        <div class="pd-picker" role="group" aria-labelledby="products-title">
        ${items.map(item=>`<button type="button" data-product="${item.key}" aria-pressed="${item===current}" aria-controls="pd-stage">${icon(item)}<span>${t(item.label)}</span></button>`).join('')}
        </div></header>
        ${matrix()}<div id="pd-stage"></div><div class="pd-tech-host"></div>
        <dialog class="pd-viewer" aria-label="${say('Product images','產品圖片')}">
          <div class="pd-tools"><span></span><button type="button" data-image="close" aria-label="${say('Close image','關閉圖片')}">×</button></div>
          <img src="${image(current,1)}" alt=""><div class="pd-pager"><button type="button" data-image="prev" aria-label="${say('Previous image','上一張')}">←</button><span aria-live="polite"></span><button type="button" data-image="next" aria-label="${say('Next image','下一張')}">→</button></div>
        </dialog>
      </div>`;
    const q=selector=>root.querySelector(selector);
    const stage=q('#pd-stage'),viewer=q('.pd-viewer');
    let slide=0;
    function openImage(i){
      const descriptions=t(current.alt);
      slide=(i+descriptions.length)%descriptions.length;
      const big=q('.pd-viewer img');
      big.src=image(current,slide+1);
      big.alt=descriptions[slide];
      q('.pd-tools span').textContent=t(current.name)+' · '+(slide+1)+' / '+descriptions.length;
      q('.pd-pager span').textContent=big.alt;
      for(const b of viewer.querySelectorAll('.pd-pager button'))b.hidden=descriptions.length===1;
      if(!viewer.open)viewer.showModal();
    }
    viewer.onkeydown=e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
        e.preventDefault();
        openImage(slide+(e.key==='ArrowRight'?1:-1));
      }
    };
    function feedback(){
      const item=current, pick=selections.get(item.key);
      const region=q('.pd-response');
      const choices=stage.querySelectorAll('[data-pick]');
      for(const [index,b] of choices.entries()){
        b.setAttribute('aria-pressed',String(index===pick));
        b.classList.toggle('pd-retry',index===pick&&!item.clips&&pick!==item.correct);
      }
      if(pick===undefined){region.innerHTML='';return}
      const clip=item.clips?.[pick],correct=pick===item.correct;
      const headline=clip?say('Sample AI note','AI 摘要範例')+' · '+clip[0]:
        correct?say('Correct','答對了'):say('Try again','再試一次');
      region.innerHTML=`<strong>${headline}</strong> ${clip?clip[zh?4:3]:t(item.explain)}
        <button type="button" class="pd-reset" data-reset>${say('Reset','重試')}</button>`;
    }
    function render(){
      const p=current, app=!!p.app;
      const gallery=t(p.alt).map((alt,i)=>`<button type="button" class="pd-shot" data-shot="${i}" aria-label="${say('Enlarge','放大')} · ${alt}">
        <img src="${image(p,i+1)}" alt="${alt}" width="${app?600:1400}" height="${app?1300:1080}">
      </button>`).join('');
      const options=p.clips?p.clips.map(row=>`<time>${row[0]}</time><span>${row[zh?2:1]}</span>`):p.key==='yike'?t(p.options):p.options;
      const outbound=(href,label)=>`<a href="${href}" target="_blank" rel="noopener noreferrer">${label} <span aria-hidden="true">↗</span></a>`;
      stage.dataset.item=p.key;
      stage.innerHTML=`
        <div class="pd-art ${app?'':'pd-web'}">
          <div class="pd-orbit" aria-hidden="true"></div>
          <div class="pd-photos">${gallery}</div>
          <button type="button" class="pd-zoom" data-shot="0"><span aria-hidden="true">⤢</span> ${app?say('App Store images','放大商店圖片'):say('Website screenshot','放大網站截圖')}</button>
        </div>
        <div class="pd-body">
          <p class="pd-platform">${t(p.name)} <span> / ${app?'iOS':'Web'}</span></p>
          <h3>${t(p.headline)}</h3>
          <p class="pd-pitch">${t(p.pitch)}</p>
          <div class="pd-exercise">
            <p id="pd-prompt">${t(p.prompt)}</p>
            ${p.example?`<p class="pd-example" lang="${({examace:'nl',woordjes:'nl',tango:'ja',english:'en',korean:'ko',huayu:'zh-Hant',yike:zh?'zh-Hant':'en'})[p.key]}">${p.key==='yike'?t(p.example):p.example}</p>`:''}
            <div class="pd-choices ${p.clips?'pd-clips':''}" role="group" aria-labelledby="pd-prompt">
              ${options.map((opt,i)=>`<button data-pick="${i}" type="button">${opt}</button>`).join('')}
            </div>
            <div role="status" aria-atomic="true" class="pd-response"></div>
          </div>
          <p class="pd-disclosure">${say('Interactive sample · No live AI or account needed.','互動範例，不需登入，也不會呼叫即時 AI。')}</p>
          <nav class="pd-links" aria-label="${t(p.name)}">
            <a class="pd-read" href="#pd-decision">${say('How it works','看技術拆解')} ↓</a>
            ${p.web?outbound(p.web,say('Open website','前往產品網站')):''}
            ${app?outbound(apple(p.app),say('View on App Store','前往 App Store')):''}
          </nav>
        </div>`;
      q('.pd-tech-host').innerHTML=techPanel(p);
      for(const b of root.querySelectorAll('[data-product]'))b.setAttribute('aria-pressed',String(b.dataset.product===p.key));
      feedback();
    }
    function overview(open){
      q('.pd-overview').setAttribute('aria-expanded',String(open));
      q('.pd-overview').textContent=open?say('Back to demos ↓','回到示範 ↓'):techButton+' ↗';
      q('.pd-matrix').hidden=!open;
      stage.hidden=q('.pd-tech-host').hidden=open;
    }
    function select(item){
      overview(false);
      current=item;
      render();
      const url=new URL(location.href);
      url.searchParams.delete('view');
      url.searchParams.set('product',item.key);
      url.searchParams.set('lang',lang);
      url.hash='products';
      history.replaceState(null,'',url.href);
    }
    root.onclick=e=>{
      const b=e.target.closest('button');
      if(!b){if(e.target===viewer)viewer.close();return}
      const d=b.dataset;
      if(b.matches('.pd-overview')){
        const open=q('.pd-matrix').hidden;
        overview(open);
        const url=new URL(location.href);
        if(open)url.searchParams.set('view','overview');else url.searchParams.delete('view');
        url.hash='products';
        history.replaceState(null,'',url.href);
      }
      if(d.product)select(byKey(d.product));
      if(d.view||d.nextProduct!==undefined){
        select(d.view?byKey(d.view):items[(items.indexOf(current)+1)%items.length]);
        q('[data-product="'+current.key+'"]').focus({preventScroll:true});
        root.scrollIntoView({block:'start'});
      }
      if(d.shot!==undefined)openImage(Number(d.shot));
      if(d.image==='close')viewer.close();
      if(d.image==='prev'||d.image==='next')openImage(slide+(d.image==='next'?1:-1));
      if(d.pick!==undefined){selections.set(current.key,Number(d.pick));feedback()}
      if(d.reset!==undefined){
        selections.delete(current.key);feedback();q('[data-pick]').focus({preventScroll:true});
      }
    };
    render();
    if(new URLSearchParams(location.search).get('view')==='overview')overview(true);
  }
  window.ProductDemos={mount};
})();
