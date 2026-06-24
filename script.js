const QUIZ_SIZE = 10;

const questionPool = [
  {
    text: '日本で一番高い山はどれですか？',
    choices: ['北岳', '槍ヶ岳', '富士山', '奥穂高岳'],
    correct: 2,
  },
  {
    text: '日本国憲法が施行された年はいつですか？',
    choices: ['1945年', '1946年', '1947年', '1948年'],
    correct: 2,
  },
  {
    text: '太陽系で最も大きい惑星はどれですか？',
    choices: ['土星', '木星', '天王星', '海王星'],
    correct: 1,
  },
  {
    text: '次のうち、シェイクスピアの作品はどれですか？',
    choices: ['ドン・キホーテ', '罪と罰', 'ハムレット', '変身'],
    correct: 2,
  },
  {
    text: 'リトマス試験紙が青から赤に変わるのはどのような液体に触れたときですか？',
    choices: ['中性の液体', 'アルカリ性の液体', '酸性の液体', '蒸留水'],
    correct: 2,
  },
  {
    text: '日本の国鳥はどれですか？',
    choices: ['ツル', 'タンチョウ', 'キジ', 'トキ'],
    correct: 2,
  },
  {
    text: '世界で最も長い川はどれですか？',
    choices: ['アマゾン川', 'ミシシッピ川', 'ナイル川', '長江'],
    correct: 2,
  },
  {
    text: '元素記号「Au」はどの元素ですか？',
    choices: ['銀', '銅', '金', '鉄'],
    correct: 2,
  },
  {
    text: '日本で最も面積の広い都道府県はどれですか？',
    choices: ['岩手県', '長野県', '福島県', '北海道'],
    correct: 3,
  },
  {
    text: '「吾輩は猫である」の作者はだれですか？',
    choices: ['森鷗外', '川端康成', '芥川龍之介', '夏目漱石'],
    correct: 3,
  },
  {
    text: '東京タワーの高さは何メートルですか？',
    choices: ['250m', '299m', '333m', '400m'],
    correct: 2,
  },
  {
    text: 'フランス革命が起きた年はいつですか？',
    choices: ['1776年', '1789年', '1804年', '1815年'],
    correct: 1,
  },
  {
    text: '「モナ・リザ」を描いたのはだれですか？',
    choices: ['ミケランジェロ', 'ラファエロ', 'ボッティチェリ', 'レオナルド・ダ・ヴィンチ'],
    correct: 3,
  },
  {
    text: '人体で最も大きい臓器はどれですか？',
    choices: ['肝臓', '肺', '皮膚', '小腸'],
    correct: 2,
  },
  {
    text: '日本の元号で、平成の次はなんですか？',
    choices: ['昭和', '大正', '令和', '明治'],
    correct: 2,
  },
  {
    text: '地球の表面積のうち、海が占める割合はおよそどれくらいですか？',
    choices: ['約50%', '約60%', '約70%', '約80%'],
    correct: 2,
  },
  {
    text: '次のうち哺乳類はどれですか？',
    choices: ['イカ', 'サメ', 'クジラ', 'タコ'],
    correct: 2,
  },
  {
    text: '「羅生門」の作者はだれですか？',
    choices: ['志賀直哉', '芥川龍之介', '太宰治', '川端康成'],
    correct: 1,
  },
  {
    text: '人間の体で最も硬い組織はどれですか？',
    choices: ['骨', '爪', '歯のエナメル質', '軟骨'],
    correct: 2,
  },
  {
    text: '「アンネの日記」を書いたのはだれですか？',
    choices: ['ヘレン・ケラー', 'アンネ・フランク', 'マリー・キュリー', 'フロレンス・ナイチンゲール'],
    correct: 1,
  },
  {
    text: '電気の単位「ボルト（V）」は何を表しますか？',
    choices: ['電流', '電力', '電気抵抗', '電圧'],
    correct: 3,
  },
  {
    text: '「源氏物語」を書いたのはだれですか？',
    choices: ['清少納言', '小野小町', '紫式部', '和泉式部'],
    correct: 2,
  },
  {
    text: 'DNAの塩基のうち、アデニン（A）と対になるのはどれですか？',
    choices: ['シトシン（C）', 'グアニン（G）', 'チミン（T）', 'ウラシル（U）'],
    correct: 2,
  },
  {
    text: '東海道新幹線が開通したのはいつですか？',
    choices: ['1960年', '1962年', '1964年', '1966年'],
    correct: 2,
  },
  {
    text: '国連（国際連合）の本部はどこにありますか？',
    choices: ['ジュネーブ', 'パリ', 'ニューヨーク', 'ワシントンD.C.'],
    correct: 2,
  },
  {
    text: '日本の都道府県の数はいくつですか？',
    choices: ['43', '45', '47', '49'],
    correct: 2,
  },
  {
    text: '「老人と海」を書いたのはだれですか？',
    choices: ['スタインベック', 'フィッツジェラルド', 'フォークナー', 'ヘミングウェイ'],
    correct: 3,
  },
  {
    text: '人間の染色体は通常何本ですか？',
    choices: ['23本', '36本', '46本', '52本'],
    correct: 2,
  },
  {
    text: '鎌倉幕府を開いたのはだれですか？',
    choices: ['足利尊氏', '平清盛', '北条時政', '源頼朝'],
    correct: 3,
  },
  {
    text: '光合成で植物が吸収するガスはどれですか？',
    choices: ['酸素', '窒素', '二酸化炭素', '水素'],
    correct: 2,
  },
  {
    text: 'ノーベル賞を設立したのはだれですか？',
    choices: ['アルベルト・アインシュタイン', 'アルフレッド・ノーベル', 'マリー・キュリー', 'ニールス・ボーア'],
    correct: 1,
  },
  {
    text: '「走れメロス」の作者はだれですか？',
    choices: ['夏目漱石', '三島由紀夫', '太宰治', '志賀直哉'],
    correct: 2,
  },
  {
    text: '日本で初めて世界遺産に登録されたのは何年ですか？',
    choices: ['1991年', '1993年', '1995年', '1997年'],
    correct: 1,
  },
  {
    text: '人体に含まれる最も多い元素はどれですか？',
    choices: ['炭素', '水素', '窒素', '酸素'],
    correct: 3,
  },
  {
    text: 'ピタゴラスの定理の正しい式はどれですか？',
    choices: ['a＋b＝c', 'a²－b²＝c²', 'a²＋b²＝c²', 'a³＋b³＝c³'],
    correct: 2,
  },
  {
    text: '地球の公転周期はおよそどれくらいですか？',
    choices: ['約300日', '約330日', '約365日', '約400日'],
    correct: 2,
  },
  {
    text: '次のうち、江戸時代に活躍した浮世絵師はだれですか？',
    choices: ['狩野永徳', '葛飾北斎', '雪舟', '長谷川等伯'],
    correct: 1,
  },
  {
    text: '光の速さはおよそ何km/秒ですか？',
    choices: ['約3万km/秒', '約30万km/秒', '約300万km/秒', '約3000万km/秒'],
    correct: 1,
  },
  {
    text: '日本で最も人口の多い政令指定都市はどれですか？（東京23区を除く）',
    choices: ['大阪市', '名古屋市', '横浜市', '札幌市'],
    correct: 2,
  },
  {
    text: '第二次世界大戦が終結した年はいつですか？',
    choices: ['1943年', '1944年', '1945年', '1946年'],
    correct: 2,
  },
  {
    text: '「坊っちゃん」の作者はだれですか？',
    choices: ['森鷗外', '夏目漱石', '島崎藤村', '二葉亭四迷'],
    correct: 1,
  },
  {
    text: '地球から月までの平均距離はおよそどれくらいですか？',
    choices: ['約3.8万km', '約38万km', '約380万km', '約3800万km'],
    correct: 1,
  },
  {
    text: '水に溶かすとアルカリ性になるのはどれですか？',
    choices: ['塩化ナトリウム', '砂糖', '重曹（炭酸水素ナトリウム）', '酢酸'],
    correct: 2,
  },
  {
    text: '江戸幕府の初代将軍はだれですか？',
    choices: ['豊臣秀吉', '徳川家光', '徳川秀忠', '徳川家康'],
    correct: 3,
  },
  {
    text: '次のうち、アフリカ大陸の国はどれですか？',
    choices: ['ペルー', 'カンボジア', 'ウクライナ', 'エチオピア'],
    correct: 3,
  },
  {
    text: '「星の王子さま」の作者はだれですか？',
    choices: ['ユゴー', 'サン＝テグジュペリ', 'カミュ', 'モーパッサン'],
    correct: 1,
  },
  {
    text: '赤血球の主な役割はどれですか？',
    choices: ['免疫', '止血', '酸素の運搬', '栄養の吸収'],
    correct: 2,
  },
  {
    text: '日本の最南端の島はどれですか？',
    choices: ['与那国島', '沖ノ鳥島', '南鳥島', '択捉島'],
    correct: 1,
  },
  {
    text: '次のうち、室町幕府を開いたのはだれですか？',
    choices: ['足利義満', '足利尊氏', '足利義政', '足利義昭'],
    correct: 1,
  },
  {
    text: '「ドン・キホーテ」の作者はだれですか？',
    choices: ['ダンテ', 'ゲーテ', 'セルバンテス', 'チョーサー'],
    correct: 2,
  },
];

function pickQuestions(pool, n) {
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

let questions = pickQuestions(questionPool, QUIZ_SIZE);
let currentIndex = 0;
let score = 0;
let answered = false;

const questionNumber = document.getElementById('question-number');
const progressFill = document.getElementById('progress-fill');
const questionText = document.getElementById('question-text');
const choicesEl = document.getElementById('choices');
const feedbackEl = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const scoreText = document.getElementById('score-text');
const resultMessage = document.getElementById('result-message');
const retryBtn = document.getElementById('retry-btn');

function showQuestion() {
  answered = false;
  const q = questions[currentIndex];

  questionNumber.textContent = `第${currentIndex + 1}問 / 全${QUIZ_SIZE}問`;
  progressFill.style.width = `${(currentIndex / QUIZ_SIZE) * 100}%`;

  questionText.textContent = q.text;

  choicesEl.innerHTML = '';
  q.choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = choice;
    btn.addEventListener('click', () => selectAnswer(i));
    choicesEl.appendChild(btn);
  });

  feedbackEl.textContent = '';
  feedbackEl.className = 'feedback';
  nextBtn.style.display = 'none';
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = questions[currentIndex];
  const buttons = choicesEl.querySelectorAll('.choice-btn');

  buttons.forEach((btn) => (btn.disabled = true));

  if (selectedIndex === q.correct) {
    score++;
    buttons[selectedIndex].classList.add('correct');
    feedbackEl.textContent = '✓ 正解です！';
    feedbackEl.className = 'feedback correct';
  } else {
    buttons[selectedIndex].classList.add('incorrect');
    buttons[q.correct].classList.add('correct');
    feedbackEl.textContent = `✗ 不正解。正解は「${q.choices[q.correct]}」です。`;
    feedbackEl.className = 'feedback incorrect';
  }

  const isLast = currentIndex === QUIZ_SIZE - 1;
  nextBtn.textContent = isLast ? '結果を見る' : '次の問題へ';
  nextBtn.style.display = 'block';
}

function showResult() {
  quizScreen.style.display = 'none';
  resultScreen.style.display = 'block';

  scoreText.textContent = `${QUIZ_SIZE}問中 ${score}問正解`;

  if (score === QUIZ_SIZE) {
    resultMessage.textContent = '素晴らしい！全問正解です！';
  } else if (score >= 7) {
    resultMessage.textContent = 'よくできました！もう一度挑戦してさらに高得点を目指しましょう。';
  } else {
    resultMessage.textContent = 'まだ伸びしろがあります！問題はランダムに変わるので、もう一度挑戦してみましょう。';
  }
}

function resetQuiz() {
  questions = pickQuestions(questionPool, QUIZ_SIZE);
  currentIndex = 0;
  score = 0;
  answered = false;
  quizScreen.style.display = 'block';
  resultScreen.style.display = 'none';
  showQuestion();
}

nextBtn.addEventListener('click', () => {
  currentIndex++;
  if (currentIndex < QUIZ_SIZE) {
    showQuestion();
  } else {
    showResult();
  }
});

retryBtn.addEventListener('click', resetQuiz);

showQuestion();
