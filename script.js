// ジャンルごとの質問リスト（ここを自由に追加・変更してください！）
const questions = {
  daily: [
    "今日あった一番面白かったことは？",
    "最近食べたもので一番美味しかったものは？",
    "今週末、時間が空いたら何したい？",
    "最近気になっているニュースや話題は？",
    "今日の自分に点数をつけるなら100点満点中何点？",
    "最近、密かに笑ってしまった出来事は？"
  ],
  love: [
    "お互いの第一印象はどんな感じだった？",
    "今までで一番嬉しかった言葉は？",
    "次にデートで行きたい場所は？",
    "相手の「ここ、可愛い（かっこいい）」と思うところは？",
    "一緒に撮った写真で一番のお気に入りは？",
    "初デートの時の裏話をひとつ教えて！"
  ],
  if: [
    "もし100万円が当たったら、二人で何をする？",
    "もし明日から1週間休みになったらどこに旅行行く？",
    "もし一つだけ魔法が使えたら、相手に何をしてあげる？",
    "もし一日だけお互いが入れ替わったら何をする？",
    "もしペットを飼うなら、どんな動物にどんな名前をつける？",
    "もし映画の主人公になれるなら、どんなジャンルがいい？"
  ]
};

let isSpinning = false;

function startSlot(category) {
  // すでにスロットが回っている時は二重に反応しないようにする
  if (isSpinning) return;
  isSpinning = true;

  const slotScreen = document.getElementById('slot-screen');
  const questionText = document.getElementById('question-text');
  const buttons = document.querySelectorAll('.btn');

  // スロット中はボタンを押せないようにする
  buttons.forEach(btn => btn.disabled = true);
  slotScreen.classList.add('spinning');

  // スロットの回転時間（2000ミリ秒 ＝ 2秒）
  const duration = 2000; 
  // 文字が切り替わるスピード（50ミリ秒）
  const intervalSpeed = 50; 

  // 全ての質問を一つにまとめた配列（パラパラ演出用）
  const allQuestions = [...questions.daily, ...questions.love, ...questions.if];

  // パラパラと文字を切り替える処理
  let spinInterval = setInterval(() => {
    const randomText = allQuestions[Math.floor(Math.random() * allQuestions.length)];
    questionText.textContent = randomText;
  }, intervalSpeed);

  // 指定した時間（2秒）後にストップさせる処理
  setTimeout(() => {
    clearInterval(spinInterval); // パラパラを止める
    
    // 選んだジャンルの中から、最終的な結果をひとつ選ぶ
    const finalPool = questions[category];
    const finalResult = finalPool[Math.floor(Math.random() * finalPool.length)];
    
    // 結果を表示
    questionText.textContent = finalResult;
    slotScreen.classList.remove('spinning');
    
    // ボタンを再び押せるようにする
    buttons.forEach(btn => btn.disabled = false);
    isSpinning = false;
  }, duration);
}