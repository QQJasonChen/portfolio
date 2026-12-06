// Loaded only by the public-teaching edition.
(() => {
  const video='https://www.youtube.com/watch?v=sNS6l_3Z-DY', channel='https://www.youtube.com/@qqlife';
  const note=(heading,body,proof,cta,href)=>({heading,body,proof,cta,href});
  window.EditionStories.en.creator={...note('YouTuber: teaching a tool by putting it to work.',
        'On QQ Life I teach in Mandarin. One walkthrough starts with a practical question: before asking Notion AI for an answer, how should you organise the workspace it will read?',
        'Watch how I explain the setup. It is a public example of how I teach a workflow, separate from the private work I did with clients.',
        'Watch the Notion AI walkthrough', video), channel, channelLabel:'QQ Life channel'};
  window.EditionStories.zh.creator={...note('YouTuber：把一套工具教到別人能上手。',
        '我在 QQ Life 用中文做教學。有一支影片從很實際的問題出發：想讓 Notion AI 回答得有用，工作區的資料要先怎麼整理？',
        '你可以直接看我怎麼示範。這是公開的教學作品，和我替客戶導入的內部系統不同。',
        '看這支 Notion AI 教學',video), channel, channelLabel:'QQ Life 頻道'};
  window.EditionStories.ja.creator={...note('YouTuberとして、ツールの使い方を伝える。',
        'QQ Lifeでは中国語で解説しています。ある動画では「Notion AIから役立つ答えを得るには、先にワークスペースをどう整理すればよいか」という問いを取り上げました。',
        '顧客の社内システムとは別の公開教材です。画面を見せながら作業手順をどう伝えているか、ご覧いただけます。',
        'Notion AIの解説を見る（中国語）',video), channel, channelLabel:'QQ Life チャンネル'};
})();
