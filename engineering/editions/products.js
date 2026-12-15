// The text and answers in this exhibit are local examples, never calls to the apps.
(() => {
  'use strict';
  /* Tool marks: Lobe Icons, https://lobehub.com/icons
     @lobehub/icons-static-svg 1.102.0 (Notion 1.104.0)
MIT License

Copyright (c) 2023 LobeHub

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
  */
  const marks={
  "gemini": "<svg aria-hidden=\"true\" focusable=\"false\" height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"#3186FF\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#lobe-icons-gemini-0-_R_0_)\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#lobe-icons-gemini-1-_R_0_)\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#lobe-icons-gemini-2-_R_0_)\"></path><defs><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"lobe-icons-gemini-0-_R_0_\" x1=\"7\" x2=\"11\" y1=\"15.5\" y2=\"12\"><stop stop-color=\"#08B962\"></stop><stop offset=\"1\" stop-color=\"#08B962\" stop-opacity=\"0\"></stop></linearGradient><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"lobe-icons-gemini-1-_R_0_\" x1=\"8\" x2=\"11.5\" y1=\"5.5\" y2=\"11\"><stop stop-color=\"#F94543\"></stop><stop offset=\"1\" stop-color=\"#F94543\" stop-opacity=\"0\"></stop></linearGradient><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"lobe-icons-gemini-2-_R_0_\" x1=\"3.5\" x2=\"17.5\" y1=\"13.5\" y2=\"12\"><stop stop-color=\"#FABC12\"></stop><stop offset=\".46\" stop-color=\"#FABC12\" stop-opacity=\"0\"></stop></linearGradient></defs></svg>",
  "codex": "<svg aria-hidden=\"true\" focusable=\"false\" height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M19.503 0H4.496A4.496 4.496 0 000 4.496v15.007A4.496 4.496 0 004.496 24h15.007A4.496 4.496 0 0024 19.503V4.496A4.496 4.496 0 0019.503 0z\" fill=\"#fff\"></path><path d=\"M9.064 3.344a4.578 4.578 0 012.285-.312c1 .115 1.891.54 2.673 1.275.01.01.024.017.037.021a.09.09 0 00.043 0 4.55 4.55 0 013.046.275l.047.022.116.057a4.581 4.581 0 012.188 2.399c.209.51.313 1.041.315 1.595a4.24 4.24 0 01-.134 1.223.123.123 0 00.03.115c.594.607.988 1.33 1.183 2.17.289 1.425-.007 2.71-.887 3.854l-.136.166a4.548 4.548 0 01-2.201 1.388.123.123 0 00-.081.076c-.191.551-.383 1.023-.74 1.494-.9 1.187-2.222 1.846-3.711 1.838-1.187-.006-2.239-.44-3.157-1.302a.107.107 0 00-.105-.024c-.388.125-.78.143-1.204.138a4.441 4.441 0 01-1.945-.466 4.544 4.544 0 01-1.61-1.335c-.152-.202-.303-.392-.414-.617a5.81 5.81 0 01-.37-.961 4.582 4.582 0 01-.014-2.298.124.124 0 00.006-.056.085.085 0 00-.027-.048 4.467 4.467 0 01-1.034-1.651 3.896 3.896 0 01-.251-1.192 5.189 5.189 0 01.141-1.6c.337-1.112.982-1.985 1.933-2.618.212-.141.413-.251.601-.33.215-.089.43-.164.646-.227a.098.098 0 00.065-.066 4.51 4.51 0 01.829-1.615 4.535 4.535 0 011.837-1.388zm3.482 10.565a.637.637 0 000 1.272h3.636a.637.637 0 100-1.272h-3.636zM8.462 9.23a.637.637 0 00-1.106.631l1.272 2.224-1.266 2.136a.636.636 0 101.095.649l1.454-2.455a.636.636 0 00.005-.64L8.462 9.23z\" fill=\"url(#lobe-icons-codex-_R_0_)\"></path><defs><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"lobe-icons-codex-_R_0_\" x1=\"12\" x2=\"12\" y1=\"3\" y2=\"21\"><stop stop-color=\"#B1A7FF\"></stop><stop offset=\".5\" stop-color=\"#7A9DFF\"></stop><stop offset=\"1\" stop-color=\"#3941FF\"></stop></linearGradient></defs></svg>",
  "notion": "<svg aria-hidden=\"true\" focusable=\"false\" fill=\"currentColor\" fill-rule=\"evenodd\" height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path clip-rule=\"evenodd\" d=\"M15.257.055l-13.31.98C.874 1.128.5 1.83.5 2.667v14.559c0 .654.233 1.213.794 1.96l3.129 4.06c.513.653.98.794 1.962.745l15.457-.932c1.307-.093 1.681-.7 1.681-1.727V4.954c0-.53-.21-.684-.829-1.135l-.106-.078L18.34.755c-1.027-.746-1.45-.84-3.083-.7zm-8.521 4.63c-1.263.086-1.549.105-2.266-.477L2.647 2.76c-.186-.187-.092-.42.375-.466l12.796-.933c1.074-.094 1.634.28 2.054.606l2.195 1.587c.093.047.326.326.047.326l-13.216.794-.162.01zM5.263 21.193V7.287c0-.606.187-.886.748-.933l15.176-.886c.515-.047.748.28.748.886v13.81c0 .609-.093 1.122-.934 1.168l-14.523.84c-.842.047-1.215-.232-1.215-.98zm14.338-13.16c.093.422 0 .842-.422.89l-.699.139v10.264c-.608.327-1.168.513-1.635.513-.747 0-.934-.232-1.495-.932l-4.576-7.185v6.952l1.448.327s0 .84-1.169.84l-3.221.186c-.094-.187 0-.654.327-.747l.84-.232V9.853L7.832 9.76c-.093-.42.14-1.026.794-1.073l3.456-.232 4.763 7.279v-6.44l-1.214-.14c-.094-.513.28-.887.747-.933l3.223-.187z\"></path></svg>",
  "claudecode": "<svg aria-hidden=\"true\" focusable=\"false\" height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path clip-rule=\"evenodd\" d=\"M20.998 10.949H24v3.102h-3v3.028h-1.487V20H18v-2.921h-1.487V20H15v-2.921H9V20H7.488v-2.921H6V20H4.487v-2.921H3V14.05H0V10.95h3V5h17.998v5.949zM6 10.949h1.488V8.102H6v2.847zm10.51 0H18V8.102h-1.49v2.847z\" fill=\"#D97757\" fill-rule=\"evenodd\"></path></svg>",
  "grok": "<svg aria-hidden=\"true\" focusable=\"false\" fill=\"currentColor\" fill-rule=\"evenodd\" height=\"1em\" style=\"flex:none;line-height:1\" viewBox=\"0 0 24 24\" width=\"1em\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815\"></path></svg>"
};
  const mark=(key,id)=>marks[key].replaceAll('_R_0_',id);
  const agentKeys=['claudecode','codex','gemini','grok'];
  const base='editions/showcase/';
  const apple=id=>'https://apps.apple.com/tw/app/id'+id;
  const items=[
    {
      key:'tingzhai', label:['TingZhai','聽摘'], name:['TingZhai','聽摘'], app:6786615132, web:'https://mytingzhai.com/',
      alt:[['Hands-free podcast capture','Reviewing a saved passage'],['免持摘錄 Podcast 片段','回顧已儲存的摘錄']],
      headline:['Listen across languages. Keep the source.','跨語言聽 Podcast，找回原始脈絡。'],
      pitch:['Follow a multilingual podcast with an English or Traditional Chinese AI summary. Save a moment hands-free and return to the original audio by timestamp.','聽不同語言的 Podcast，配合繁中或英文 AI 導讀。免持摘下一句，再依時間戳回到原音。'],
      prompt:['Pick a moment to save','選一句，試著摘下來'],
      clips:[
        ['02:14','The alert disappeared after the update.','更新後，警示就消失了。','The timing is a clue, but it does not tell us what caused the change.','時間順序是線索，但無法單憑先後順序判斷原因。'],
        ['02:21','Two clean checks don’t prove a fix.','兩次檢查正常，不等於問題已經解決。','The speaker separates what the team observed from what it can prove. Two checks passed; the cause is still open.','講者把觀察與結論分開：兩次檢查確實通過，原因卻還沒有釐清。'],
        ['02:28','What would make the issue come back?','什麼條件下，問題會再發生？','Before closing a case, agree on the conditions for a repeatable test.','結案前，先和團隊約定可以重複驗證的測試條件。']
      ]
    },
    {
      key:'examace', label:['Exam Ace','荷蘭融入考'],name:['Dutch Exam Ace','Dutch Exam Ace'],
      web:'https://dutch-exam-ace.com/', alt:[['Dutch Exam Ace · English homepage','Dutch Exam Ace · Practice options'],['荷蘭融入考英文首頁','荷蘭融入考練習選單']],
      headline:['Can you answer in a full sentence?','換你用荷蘭文回答。'],
      pitch:['Preparing for my Dutch exam, I needed a way to practise everyday questions and understand what was missing from my answers.','準備荷蘭文融入考時，我需要反覆練習日常問答，也想知道自己的答案還少了什麼。'],
      prompt:['A2 speaking · Which reply answers both parts?','A2 口說｜哪個回答有答到兩個問題？'],
      example:'Hoe ga je naar je werk? Waarom?', options:['Ik ga met de fiets.','Ik fiets, want het is dichtbij.'], correct:1,
      explain:['The first answer tells us how. The second adds a reason: “I cycle because it’s nearby.” Try saying it with a reason of your own.','第一句只回答交通方式。第二句補上原因：「我騎腳踏車，因為很近。」換成你自己的理由說一次。']
    },
    {
      key:'spreek',label:['Spreek A2','Spreek A2'],name:['Spreek A2','Spreek A2 荷蘭文口說'],app:6824080055,
      alt:[['Speaking practice and sample question','Mock exams and question library'],['口說練習和題目','模擬試題和題庫']],
      headline:['Practise first. Share by choice.','先練習，再決定要不要分享。'],
      pitch:['Record an answer on the phone. For feedback, send the recording and a question-specific prompt to an AI app of your choice.','先在手機上錄下回答。想要回饋時，再把錄音和針對題目撰寫的評閱提示詞，交給自己選擇的 AI App。'],
      prompt:['Which instruction gives the reviewer enough context?','哪個提示能讓 AI 知道該怎麼評閱？'],
      example:'“Wat doe je in het weekend? Waarom?”',
      options:[['Score my Dutch.','Check my activity and reason.'],['替我的荷蘭文打分數。','確認我有回答活動和原因。']],correct:1,
      explain:['The second prompt names both parts of the task. The app includes the question and its review criteria with the recording.','第二個提示說明題目的兩個要求。App 把原題和檢核項目一起放進評閱提示詞。']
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
      alt:[['Dutch vocabulary card','Dutch listening practice with video'],['荷蘭文練習首頁','荷蘭文單字與發音練習']],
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
      alt:[['Korean study decks','Korean travel scenarios'],['韓文單字卡組','韓文字母母音練習']],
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
      stack:'RAG · MCP · OAuth/PKCE · Notion REST API',
      decision:['Answer from source excerpts. Keep MCP read-only.','根據原文片段回答，MCP 只提供唯讀查詢。'],
      path:[['Headset or voice','Timestamped clip','Transcript + context','Review or export'],['耳機或語音','帶時間戳的摘錄','逐字稿與上下文','複習或匯出']],
      detail:[
        ['Two input paths','兩條免持輸入路徑','On compatible headsets a double press sends the iOS next-track command. In capture mode, MPRemoteCommandCenter maps that event to a bookmark instead of a skip. For voice triggers, Apple Speech waits for a complete phrase. A short cooldown and a session check prevent duplicate or stale callbacks.','支援的耳機按兩下會送出 iOS「下一首」指令。開啟摘錄模式後，MPRemoteCommandCenter 把這個事件轉成時間標記。另一條路用 Apple Speech 辨識語音，等喚醒詞完整才動作，再以短暫冷卻和工作階段檢查，避免重複觸發或接到上一次的回呼。'],
        ['One episode, different languages','同一集，不同語言的導讀','The first segment informs language detection. Translation preserves timestamps, while generated guides are cached by language and quality. Overlapping requests can share work without returning a guide in the wrong language.','先用開頭片段辨識語言，分批翻譯時保留時間戳。AI 導讀的快取分開記錄輸出語言與品質；相同請求可以共用生成工作，避免誤取另一種語言的結果。'],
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
    spreek:{
      stack:'SwiftUI · AVFoundation · StoreKit',
      decision:['Keep recordings local. Let the learner choose the AI reviewer.','錄音留在裝置，由學習者決定交給哪個 AI 評閱。'],
      path:[['Play prompt','Record locally','Prepare criteria','Share by choice'],['朗讀題目','在本機錄音','組合評閱條件','選擇分享對象']],
      detail:[
        ['Local practice','裝置端練習','AVAudioRecorder captures AAC on the device. The native audio layer handles interruptions. AVSpeechSynthesizer reads Dutch prompts with adjustable speed so practice need not depend on a model request.','AVAudioRecorder 在本機錄下 AAC，原生音訊層處理中斷。AVSpeechSynthesizer 以可調語速朗讀荷蘭文題目，不必每次都呼叫模型。'],
        ['A deliberate handoff','由使用者決定的交付','The app pairs each recording with a bilingual review prompt built from the task and its criteria. The iOS share sheet hands both to a chosen app. When a destination drops the text, the learner can copy the prompt separately.','根據原題和檢核條件產生中或英文評閱提示，再用 iOS 分享選單把文字和錄音交給使用者指定的 App。若接收端漏掉文字，仍可單獨複製提示詞。'],
        ['Paid access','付費權限','The full course uses StoreKit transaction verification. A matching product and a valid, non-revoked transaction are required before unlocking.','完整課程透過 StoreKit 驗證交易，需符合產品且交易尚未撤銷才會解鎖。']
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
        ['Web and mobile','網頁與行動裝置','Learners can practise on the web or through the iOS app. The Android implementation serves packaged web lessons through a WebView, with a native bridge for billing.','學習者可以直接在網頁或 iOS 練習。Android 端以 WebView 開啟隨 App 打包的內容，並用原生橋接處理購買流程。'],
        ['Pay for analysis once','解析與播放解耦','Sentence explanations can be prepared in batches and loaded by card ID. Replaying a video does not have to trigger a fresh model request. Apple Speech handles the separate speaking exercise.','句子解析可事先分批打包，需要時按字卡 ID 載入，不必每次重播都重新問模型。跟讀則是另一條使用 Apple Speech 的流程。']
      ]
    },
    woordjes:{
      stack:'VocalLab API · FFmpeg · YouTube IFrame API',
      decision:['Check the sound itself before treating an audio request as a success.','語音 API 回傳成功，不代表那段音檔真的有聲音。'],
      path:[['Dutch example','Batch synthesis','Audio checks','Lesson playback'],['荷蘭文例句','批次合成','音訊檢查','課程播放']],
      detail:[
        ['Successful request, unusable audio','請求成功，錄音卻不能用','The Dutch production script calls VocalLab to prepare spoken examples. FFmpeg checks for unusually short or nearly silent files. A valid response can still be a bad lesson, so the file itself needs a quality check.','荷蘭文製作流程會呼叫 VocalLab 合成例句，再透過 FFmpeg 檢查過短、近乎無聲的音檔。伺服器有回應不代表教材能用，因此必須檢查實際音訊。'],
        ['One lesson, different surfaces','同一份練習，不同裝置','The public browser exercise and the iOS app offer different entry points. There is also an Android WebView implementation that reads the bundled lessons from local assets.','網頁版可直接開始練習，iOS 則有獨立的 App。Android 的實作透過 WebView 從本機載入隨 App 打包的教材。'],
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
  const storePaths={
    tango:'japanese-vocabulary-jlpt-n5-n1',woordjes:'dutch-vocabulary-woordjes',
    english:'english-vocab-pronunciation',korean:'korean-words-hangul-topik',
    huayu:'huayu-taiwan-mandarin',spreek:'spreek-a2-dutch-inburgering'
  };
  const practiceSites={tango:'tango',woordjes:'woordjes',english:'wordly'};
  const byKey=key=>items.find(item=>item.key===key);
  const initial=new URLSearchParams(location.search);
  let current=byKey(initial.get('product'))||byKey('examace');
  const selections=new Map();

  function mount(root,lang){
    if(!root || !['en','zh'].includes(lang))return;
    const zh=lang==='zh',t=pair=>pair[Number(zh)],say=(en,tw)=>zh?tw:en;
    const image=(item,n)=>{
      const en=!zh&&storePaths[item.key]&&item.key!=='spreek'&&n!=='icon';
      const path=item.app?base+item.key+(en?'-en-':'-')+n+'.jpg':base+'examace-'+n+'.jpg';
      return window.showcaseAssets?.[path]||path;
    };
    const icon=item=>item.app?`<img width="46" height="46" src="${image(item,'icon')}" alt="">`:'<span class="pd-monogram" aria-hidden="true">Aa<span>.</span></span>';
    const platform=p=>!p.app?'Web':p.web||practiceSites[p.key]?'iOS + Web':'iOS';
    const shortName=p=>['english','korean','huayu','tango','woordjes'].includes(p.key)&&!zh?t(p.label):p.key==='spreek'?'Spreek A2':t(p.name);
    const offer={
      tango:say('Monthly, annual or lifetime access','月訂閱、年訂閱或一次買斷'),
      examace:say('Free practice · €49 full bundle','免費練習 · 完整方案 €49'),
      spreek:say('Full course via in-app purchase','App 內購買完整課程')
    };
    const arrow='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10"/></svg>';
    const more='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M7 4l6 6-6 6"/></svg>';
    function destination(p){
      const website=p.key==='examace'?'https://dutch-exam-ace.com/en':practiceSites[p.key]?'https://qqjasonchen.github.io/'+practiceSites[p.key]+'/':p.web;
      const app=p.app&&(!zh&&storePaths[p.key]?'https://apps.apple.com/us/app/'+storePaths[p.key]+'/id'+p.app:apple(p.app));
      const link=(url,txt)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${txt}${arrow}</a>`;
      return `<nav class="pd-links" aria-label="${t(p.name)}">
        ${website?link(website,p.key==='examace'?say('Explore Dutch Exam Ace','開啟英文版網站'):practiceSites[p.key]?say('Try on the web','線上練習'):say('Web app · 中文','開啟網頁版')):''}
        ${p.key==='examace'&&zh?link(p.web,'中文版'):''}
        ${app?link(app,!zh&&!storePaths[p.key]?'App Store · 中文':'App Store'):''}
      </nav>`;
    }
    function metrics(){
      const entries=[
        ['tango','4,000+',say('Tango downloads','Tango 累計下載'),say('30–40 per day · 7-day average','近 7 天日均 30–40 次')],
        ['examace','≈100',say('Daily visitors','每日訪客'),say('Dutch Exam Ace · 7-day average','Dutch Exam Ace · 近 7 天日均')],
        ['tingzhai','500+',say('Podcast loads','Podcast 累計載入'),say('TingZhai · Includes my own use','聽摘 · 含我自己的使用量')]
      ];
      return `<div class="pd-metrics">${entries.map(([key,n,label,detail])=>`<button type="button" data-stat="${key}"><strong>${n}</strong><span>${label}<small>${detail}</small></span></button>`).join('')}</div>
        <p class="pd-source">${say('My product estimates · 14 Dec 2026','產品數據為個人估算 · 2026 年 12 月 14 日')}</p>`;
    }
    function matrix(){
      return `<div class="pd-list" role="group" aria-labelledby="products-title">
        ${items.map(p=>`<button type="button" class="pd-row" data-product="${p.key}" aria-pressed="${p===current}" aria-controls="pd-stage">
          ${icon(p)}<span class="pd-who"><strong>${shortName(p)}</strong><small>${platform(p)}</small></span>
          <span class="pd-what">${t(engineering[p.key].decision)}<small>${engineering[p.key].stack}</small></span>${more}
        </button>`).join('')}</div>`;
    }
    function integrationDiagram(){
      const route=(label,steps)=>`<div class="pd-lane"><strong>${label}</strong><ol>${steps.map(([main,caption])=>`<li><b>${main}</b><span>${caption}</span></li>`).join('')}</ol></div>`;
      return `<figure id="pd-mcp" class="pd-bridge" tabindex="-1">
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
    const standalone=root.tagName==='MAIN';
    const titleTag=standalone?'h1':'h2';
    const profileLink=anchor=>(root.dataset.profile?root.dataset.profile+'?lang='+lang:'')+'#'+anchor;
    const assistant=profileLink('assistant');
    function skillLinks(){
      const skills=[
        ['tingzhai','pd-rag','RAG',say('Answers with sources','回答與來源核對')],
        ['tingzhai','pd-mcp','MCP &amp; REST APIs',say('Read vs. write access','區分讀寫權限')],
        ['examace','pd-decision',say('LLM integration','LLM 串接'),say('Speech feedback','口說回饋')],
        ['yike','pd-decision',say('Data isolation','資料隔離'),say('Account checks during sync','同步時核對帳號')]
      ];
      return `<nav class="pd-skills" aria-label="${say('Engineering skills by project','從技術看作品')}">
        ${skills.map(([key,anchor,label,why])=>`<a data-jump="${anchor}" data-key="${key}" href="${productLink(key,anchor)}">
          <strong>${label} <span aria-hidden="true">↓</span></strong>
          <small>${why}</small>
        </a>`).join('')}
      </nav>`;
    }
    // Typical responsibilities, not an execution log or an automated routing claim.
    const roles=[
      ['Claude Code',say('Plan & delegate','拆解與指派'),say('Break the goal into tasks. Give each task one owner and a clear test.','拆解目標，為每項任務指定一位負責人，寫清楚驗收方式。')],
      ['Codex',say('Build & test','實作與測試'),say('Make the change, run the checks and record what still needs review.','實作修改、跑測試，記下還需要確認的部分。')],
      ['Gemini',say('Cross-check','執行與覆核'),say('Check the result against the brief. If something is off, point to the evidence.','按照原本的需求檢查成果，指出哪裡不符並附上依據。')],
      ['Grok bot',say('Desktop tasks','操作電腦'),say('Carry out a desktop task and report what happened or where it stopped.','執行電腦上的操作，回報實際結果或卡在哪一步。')]
    ];
    const records=[
      [say('Tasks','任務指派'),say('Owner, status, next step','負責人、進度、下一步')],
      [say('Context','共用脈絡'),say('Goal and acceptance criteria','目標和驗收條件')],
      [say('Memory','共用記憶'),say('Decisions and evidence','決策理由與證據')],
      [say('Skills','共用技能'),say('Reusable checklists','可沿用的操作與檢查清單')]
    ];
    function workflow(){
      const proof=(side,caption)=>{
        const src=base+'memory-'+side+'.png';
        return `<figure><figcaption>${caption}</figcaption><img loading="lazy" width="390" height="844" src="${window.showcaseAssets?.[src]||src}" alt="${side==='before'?say('Original demo: a single incident timeline.','原版示範：只有一條事件時間軸。'):say('Revised demo: find an answer, hand over or compare notes.','新版示範：查答案、交接或比較紀錄。')}"></figure>`;
      };
      return `<details id="agent-workflow"${location.hash==='#agent-workflow'?' open':''}>
        <summary><span class="aw-logos" aria-hidden="true">${['notion',...agentKeys].map(k=>mark(k,'strip')).join('')}</span>
          <span>${say('How I coordinate four AI agents','我怎麼協調四個 AI 助手')} <small>${say('Shared memory in Notion','用 Notion 共用記憶與分工')}</small></span><i aria-hidden="true"></i></summary>
        <div class="aw-body">
          <div class="aw-map">
            <p class="ey">${say('My personal workflow','我的個人工作法')}</p>
            <h2>${say('Four tools, one shared record','四個助手，共用一份任務紀錄')}</h2>
            <div class="aw-network" data-active="0">
              <svg class="aw-wire" viewBox="0 0 600 260" preserveAspectRatio="none" fill="none" aria-hidden="true">
                <path d="M125 54H210C255 54 220 130 285 130"/><path d="M475 54H390C345 54 380 130 315 130"/>
                <path d="M125 206H210C255 206 220 130 285 130"/><path d="M475 206H390C345 206 380 130 315 130"/>
              </svg>
              <div class="aw-hub">${mark('notion','center')}<b>Notion</b><span>${say('Shared memory','共用記憶')}</span></div>
              <div class="aw-roles" role="group" aria-label="${say('Select an agent to see its role','選一位助手看分工')}">
                ${roles.map(([name,job],i)=>`<button type="button" aria-controls="aw-role" data-role-index="${i}" aria-pressed="${i===0}">${mark(agentKeys[i],'map')}<b>${name}</b><span>${job}</span></button>`).join('')}
              </div>
            </div>
            <p id="aw-role" aria-live="polite" aria-atomic="true"><b>${roles[0][0]}</b> · ${roles[0][2]}</p>
          </div>
          <div class="aw-example">
            <p class="ey">${say('Inside Notion','Notion 共用紀錄')}</p>
            <h3>${say('What travels with a task','每次交接，留下什麼？')}</h3>
            <dl>${records.map(([key,value])=>`<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>
            <div class="aw-owner"><b>QQ</b><span>${say('I review the evidence and accept the work or send it back.','我核對證據，再決定通過或退回修改。')}</span></div>
            <details class="aw-history"><summary>${say('See a mobile review','看手機版的驗收範例')}</summary>
              <div class="aw-proof">${proof('before',say('Before','修改前'))}${proof('after',say('After','修改後'))}</div>
              <p>${say('In this earlier test, I checked that all three actions fit on a 390 px screen.','這是先前版本的實測：確認 390 像素寬的畫面上看得到三個操作。')}</p>
            </details>
            ${!standalone||root.dataset.profile?`<a href="${assistant}">${say('Try a fictional handover','試試虛構的交接情境')} →</a>`:''}
          </div>
        </div>
      </details>`;
    }
    function retrievalNote(){
      return `<section class="pd-retrieval" id="pd-rag" tabindex="-1" aria-labelledby="retrieval-heading">
        <h4 id="retrieval-heading">${say('TingZhai · Retrieval-augmented generation (RAG)','聽摘 · 檢索增強生成（RAG）')}</h4>
        <p>${say('When a listener asks a question across episodes, the assistant can search their transcripts by keyword. It sends matching passages and timestamps to the model. The answer can link back only to episodes retrieved for that question.','聽眾跨集提問時，助手可以用關鍵字搜尋該帳號的逐字稿，把符合的片段和時間戳交給模型。回答只能連回這次查到的單集，方便核對原文。')}</p>
      </section>`;
    }
    function productLink(key,anchor){
      const params=new URLSearchParams(location.search);
      params.delete('view');
      params.set('product',key);
      params.set('lang',lang);
      return '?'+params+'#'+anchor;
    }
    function techPanel(item){
      const e=engineering[item.key];
      return `<section class="pd-tech" aria-labelledby="pd-decision">
        <div class="pd-notes-head">
          <p class="ey">${say('Engineering notes','技術拆解')} · ${t(item.name)}</p>
          <a data-jump="pd-stage" data-key="${item.key}" href="${productLink(item.key,'pd-stage')}">${say('View demo','看操作範例')} ↑</a>
        </div>
        <h3 id="pd-decision" tabindex="-1">${t(e.decision)}</h3>
        <ol class="pd-route">${t(e.path).map((text,i)=>`<li><small>0${i+1}</small>${text}</li>`).join('')}</ol>
        ${item.key==='tingzhai'?retrievalNote()+integrationDiagram():''}
        <div class="pd-detail">${e.detail.map(d=>`<article><h4>${d[zh?1:0]}</h4><p>${d[zh?3:2]}</p></article>`).join('')}</div>
        ${e.note?`<p class="pd-scope">${t(e.note)}</p>`:''}
        <div class="pd-foot"><a href="#products">${say('All products','切換產品')} ↑</a>
        <button type="button" data-next-product>${say('Next','下一個')} · ${t(items[(items.indexOf(item)+1)%items.length].name)} →</button></div>
      </section>`;
    }
    root.innerHTML=`
      <div class="wrap pd-inner">
        <header class="pd-heading${standalone?' pd-profile':''}">
          <div>
            <p class="ey">${standalone?say('ASML · CS NPI · Netherlands','ASML · CS NPI · 荷蘭'):say('Independent work · 09 projects','獨立作品 · 09 個專案')}</p>
            <${titleTag} id="products-title">${standalone?say('Semiconductors <em>&amp; applied AI</em>','半導體工程<em>與 AI 應用</em>'):say('Engineering overview','工程技術總覽')}</${titleTag}>
          </div>
          <div class="pd-intro">
            ${standalone?`<p>${say('I started in technical support in Japan, then moved into D&amp;E imaging in the Netherlands. In CS NPI, I work with local teams to clarify equipment issues and coordinate next steps with engineering.','我從日本的技術支援轉到荷蘭做 D&E 成像設計。現在我在 CS NPI 和在地團隊釐清設備問題，協調工程團隊確認下一步。')}</p>
            <p>${say('For AI diagnostics, I want engineers to be able to check an answer against its source.','我關心的是：AI 協助診斷時，工程師能不能回到原始紀錄核對答案？')}</p>`:`<p>${say('I build and test web and iOS products with AI coding agents. In my podcast app TingZhai, AI can find a clip. Only the listener can export it to Notion.','我和 AI 開發代理協作，設計並測試網頁與 iOS 產品。在聽摘，AI 能查詢摘錄，只有聽眾能決定是否匯出到 Notion。')}</p>`}
            ${!standalone||root.dataset.profile?`<nav aria-label="${say('Featured engineering cases','精選工程案例')}">
              <a class="pd-handover" href="${assistant}">${say('Try a handover','試試專案交接')} →</a>
              <a class="pd-career" href="${profileLink('career')}">${say('Career','工程經歷')} →</a>
              <a class="pd-client" href="${profileLink('notion-demo')}">${say('Client work','客戶導入')} →</a>
            </nav>`:''}
          </div>
        </header>
        ${skillLinks()}
        ${workflow()}
        ${standalone?`<div class="pd-work-label pd-intro">
          <div><h2>${say('Nine independent products','九個個人產品')}</h2>
          <span>${say('I design and test these web and iOS products, with AI assistance for coding.','由我設計與測試網頁和 iOS 產品，開發時使用 AI 協作。')}</span></div>
        </div>`:''}
        ${metrics()}
        <div class="pd-workbench">
          <div class="pd-directory">
            <div class="pd-caption"><span>${say('Product & platform','產品與平台')}</span><span>${say('Engineering decision','工程取捨')}</span></div>
            ${matrix()}
          </div>
          <div id="pd-stage" tabindex="-1"></div>
        </div>
        <div class="pd-tech-host"></div>
        <dialog class="pd-viewer" aria-label="${say('Product images','產品圖片')}">
          <div class="pd-tools"><span></span><button type="button" data-image="close" aria-label="${say('Close image','關閉圖片')}">×</button></div>
          <img src="${image(current,1)}" alt=""><div class="pd-pager"><button type="button" data-image="prev" aria-label="${say('Previous image','上一張')}">←</button><span aria-live="polite"></span><button type="button" data-image="next" aria-label="${say('Next image','下一張')}">→</button></div>
        </dialog>
      </div>`;
    const q=selector=>root.querySelector(selector);
    const map=q('#agent-workflow');
    map.ontoggle=()=>{
      if(!root.contains(map)||map.open===(location.hash==='#agent-workflow'))return;
      const url=new URL(location.href);
      url.hash=map.open?'agent-workflow':'products';
      history.replaceState(null,'',url);
    };
    for(const button of map.querySelectorAll('[data-role-index]')){
      button.onclick=()=>{
        for(const node of map.querySelectorAll('[data-role-index]'))node.setAttribute('aria-pressed',String(button===node));
        map.querySelector('.aw-network').dataset.active=button.dataset.roleIndex;
        const [name,,detail]=roles[button.dataset.roleIndex];
        q('#aw-role').innerHTML=`<b>${name}</b> · ${detail}`;
      };
    }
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
        <img src="${image(p,i+1)}" alt="${alt}" width="${app?600:1440}" height="${app?1300:940}">
      </button>`).join('');
      const options=p.clips?p.clips.map(row=>`<time>${row[0]}</time><span>${row[zh?2:1]}</span>`):Array.isArray(p.options[0])?t(p.options):p.options;
      stage.dataset.item=p.key;
      stage.innerHTML=`
        <div class="pd-preview-heading">
          <strong>${t(p.name)}</strong>
          <a class="pd-read" data-jump="pd-decision" data-key="${p.key}" href="${productLink(p.key,'pd-decision')}">${say('Engineering notes','工程拆解')} ↓</a>
        </div>
        <div class="pd-art ${app?'':'pd-web'}">
          <div class="pd-photos">${gallery}</div>
          <button type="button" class="pd-zoom" data-shot="0" aria-label="${say('Enlarge images','放大圖片')}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6"/></svg></button>
        </div>
        ${destination(p)}
        ${offer[p.key]?`<p class="pd-offer">${offer[p.key]}</p>`:''}
        <div class="pd-body">
          <p class="pd-mobile-decision">${t(engineering[p.key].decision)}<small>${engineering[p.key].stack}</small></p>
          <p class="pd-pitch">${t(p.pitch)}</p>
          <div class="pd-exercise">
            <p id="pd-prompt">${t(p.prompt)}</p>
            ${p.example?`<p class="pd-example" lang="${({spreek:'nl',examace:'nl',woordjes:'nl',tango:'ja',english:'en',korean:'ko',huayu:'zh-Hant',yike:zh?'zh-Hant':'en'})[p.key]}">${p.key==='yike'?t(p.example):p.example}</p>`:''}
            <div class="pd-choices ${p.clips?'pd-clips':''}" role="group" aria-labelledby="pd-prompt">
              ${options.map((opt,i)=>`<button data-pick="${i}" type="button">${opt}</button>`).join('')}
            </div>
            <div role="status" aria-atomic="true" class="pd-response"></div>
          </div>
          <p class="pd-disclosure">${say('Interactive sample · No live AI or account needed.','互動範例，不需登入，也不會呼叫即時 AI。')}</p>
        </div>`;
      q('.pd-tech-host').innerHTML=techPanel(p);
      for(const b of root.querySelectorAll('[data-product]'))b.setAttribute('aria-pressed',String(b.dataset.product===p.key));
      feedback();
    }
    let pending;
    const compact=()=>matchMedia('(max-width: 860px)').matches;
    const rowFor=key=>q('[data-product="'+key+'"]');
    function select(item,persist=true){
      clearTimeout(pending);
      if(!root.isConnected||!item||viewer.open)return;
      if(current!==item){current=item;render()}
      if(!persist)return;
      history.replaceState(null,'',productLink(item.key,'products'));
    }
    for(const row of root.querySelectorAll('[data-product]')){
      const activate=()=>select(byKey(row.dataset.product),false);
      // A stationary pointer can enter a new row when the visitor scrolls.
      // Only deliberate mouse movement should replace the selected case.
      row.onpointermove=e=>{
        clearTimeout(pending);
        if(e.pointerType==='mouse'&&!compact())pending=setTimeout(activate,180);
      };
      row.onpointerleave=()=>clearTimeout(pending);
      row.onfocus=()=>{if(row.matches(':focus-visible'))activate()};
      row.onkeydown=e=>{
        const i=items.indexOf(byKey(row.dataset.product));
        if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key))return;
        e.preventDefault();
        const step=e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1;
        const dest=items[(i+step+items.length)%items.length];
        select(dest,false);rowFor(dest.key).focus();
      };
    }
    root.onclick=e=>{
      const jump=e.target.closest('[data-jump]');
      if(jump&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
        e.preventDefault();
        select(byKey(jump.dataset.key),false);
        history.replaceState(null,'',jump.getAttribute('href'));
        const target=q('#'+jump.dataset.jump);
        target.focus({preventScroll:true});
        target.scrollIntoView({block:'start'});
        return;
      }
      const b=e.target.closest('button');
      if(!b){if(e.target===viewer)viewer.close();return}
      const d=b.dataset;
      if(d.product||d.stat||d.nextProduct!==undefined){
        const p=byKey(d.product||d.stat)||items[(items.indexOf(current)+1)%items.length];
        select(p);
        if(d.nextProduct!==undefined)rowFor(p.key).focus({preventScroll:true});
        if(compact()||!d.product)q(compact()?'#pd-stage':'.pd-workbench').scrollIntoView({block:'start'});
      }
      if(d.shot!==undefined)openImage(Number(d.shot));
      if(d.image==='close')viewer.close();
      if(d.image==='prev'||d.image==='next')openImage(slide+(d.image==='next'?1:-1));
      if(d.pick!==undefined){select(current);selections.set(current.key,Number(d.pick));feedback()}
      if(d.reset!==undefined){
        selections.delete(current.key);feedback();q('[data-pick]').focus({preventScroll:true});
      }
    };
    render();
    if(standalone && ['#agent-workflow','#pd-decision','#pd-stage','#pd-mcp','#pd-rag'].includes(location.hash)){
      const target=q(location.hash)||q('#pd-decision');
      requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
    }
  }
  window.ProductDemos={mount};
})();
