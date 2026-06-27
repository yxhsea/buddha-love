// ===== 签文数据 =====
const FORTUNES = [
  {
    level: '🌸 上上签', rank: 0,
    text: '良缘已定，佳偶天成',
    poem: '千里姻缘一线牵\n花好月圆人团圆',
    emoji: '💖',
    color: '#FF4757',
    bg: '#fff0f0',
    advice: '多出去走走，缘分就在转角处',
    petals: true,
  },
  {
    level: '🌸 上签', rank: 1,
    text: '桃花将至，好事将近',
    poem: '春风送暖入君怀\n百花齐放待君来',
    emoji: '🌺',
    color: '#FF9F43',
    bg: '#fff8f0',
    advice: '保持好心情，对的人正在赶来的路上',
    petals: true,
  },
  {
    level: '🌿 中签', rank: 2,
    text: '静待时机，修身为先',
    poem: '若问前程何处有\n且看风雨后彩虹',
    emoji: '🍃',
    color: '#48DBFB',
    bg: '#f0fcff',
    advice: '先成为更好的自己，好的爱情会不期而遇',
    petals: false,
  },
  {
    level: '🌿 中签', rank: 2,
    text: '有缘自会相见',
    poem: '莫道前路无知己\n天下谁人不识君',
    emoji: '🌱',
    color: '#A29BFE',
    bg: '#f5f0ff',
    advice: '缘分这件事，急不来的，慢慢等慢慢爱',
    petals: false,
  },
  {
    level: '🌙 下签', rank: 3,
    text: '缘浅情深，且行且看',
    poem: '落花有意随流水\n流水无心恋落花',
    emoji: '🌧️',
    color: '#636e72',
    bg: '#f0f0f0',
    advice: '别灰心！下签只是提醒你要更爱自己 💪',
    petals: false,
  },
  {
    level: '💫 末签', rank: 4,
    text: '莫问姻缘，先爱自己',
    poem: '若可一人逍遥去\n何须红尘乱我心',
    emoji: '✨',
    color: '#b2bec3',
    bg: '#fafafa',
    advice: '单身是最好的增值期，搞钱搞事业吧！🚀',
    petals: false,
  },
  {
    level: '🌸 上签', rank: 1,
    text: '佳期如梦，良人将至',
    poem: '月上柳梢头\n人约黄昏后',
    emoji: '🌙',
    color: '#6c5ce7',
    bg: '#f0ecff',
    advice: '最近会有不错的邂逅，记得打扮漂亮出门哦',
    petals: true,
  },
  {
    level: '🌸 上上签', rank: 0,
    text: '天作之合，白首同心',
    poem: '愿得一心人\n白首不相离',
    emoji: '💞',
    color: '#FF4757',
    bg: '#fff0f0',
    advice: '命中注定的那个人，也许已经在你身边了 ❤️',
    petals: true,
  },
];

// ===== DOM =====
const incenseBtn = document.getElementById('incenseBtn');
const incenseStick = document.getElementById('incenseStick');
const incenseLabel = document.getElementById('incenseLabel');
const incenseArea = document.getElementById('incenseArea');
const drawBtn = document.getElementById('drawBtn');
const fortuneContainer = document.getElementById('fortuneContainer');
const sticksGroup = document.getElementById('sticksGroup');
const flyingStick = document.getElementById('flyingStick');
const flyingStickNum = document.getElementById('flyingStickNum');
const hint = document.getElementById('hint');
const smokeCanvas = document.getElementById('smokeCanvas');
const modalOverlay = document.getElementById('modalOverlay');
const modalRibbon = document.getElementById('modalRibbon');
const modalEmoji = document.getElementById('modalEmoji');
const modalSignText = document.getElementById('modalSignText');
const modalPoem = document.getElementById('modalPoem');
const modalAdvice = document.getElementById('modalAdvice');
const modalBtn = document.getElementById('modalBtn');
const historyDiv = document.getElementById('historyList');
const petalCanvas = document.getElementById('petalCanvas');

// ===== 状态 =====
let incenseLit = false;
let drawing = false;
let hasDrawn = false;
let history = [];

// ===== 烟雾粒子 =====
let smokeParticles = [];
let smokeAnimId = null;

function initSmokeCanvas() {
  const rect = incenseArea.getBoundingClientRect();
  smokeCanvas.width = smokeCanvas.offsetWidth || 100;
  smokeCanvas.height = smokeCanvas.offsetHeight || 80;
}

function startSmoke() {
  initSmokeCanvas();
  const cctx = smokeCanvas.getContext('2d');

  if (smokeAnimId) cancelAnimationFrame(smokeAnimId);

  function addSmokeParticle() {
    smokeParticles.push({
      x: 50 + (Math.random() - 0.5) * 10,
      y: 70,
      size: 4 + Math.random() * 12,
      speedX: (Math.random() - 0.5) * 0.8,
      speedY: -0.5 - Math.random() * 1.2,
      opacity: 0.5 + Math.random() * 0.3,
      color: Math.random() > 0.5 ? 'rgba(200,180,160,' : 'rgba(210,190,170,',
    });
  }

  function drawSmoke() {
    cctx.clearRect(0, 0, smokeCanvas.width, smokeCanvas.height);

    // 每秒加 3-5 个粒子
    if (incenseLit && Math.random() < 0.4) addSmokeParticle();

    smokeParticles = smokeParticles.filter(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.size += 0.15;
      p.opacity -= 0.008;
      return p.opacity > 0;
    });

    for (const p of smokeParticles) {
      cctx.beginPath();
      cctx.arc(p.x, p.y, p.size, 0, 2 * Math.PI);
      cctx.fillStyle = p.color + p.opacity + ')';
      cctx.fill();
    }

    smokeAnimId = requestAnimationFrame(drawSmoke);
  }

  drawSmoke();
}

// ===== 花瓣/纸屑 =====
let petalPieces = [];
let petalAnimId = null;

function launchPetals() {
  const c = petalCanvas;
  c.width = window.innerWidth;
  c.height = window.innerHeight;
  const cctx = c.getContext('2d');

  const petals = ['🌸', '🌺', '💗', '✨', '🪷'];
  petalPieces = [];

  for (let i = 0; i < 60; i++) {
    petalPieces.push({
      x: Math.random() * c.width,
      y: -20 - Math.random() * 200,
      size: 14 + Math.random() * 18,
      text: petals[Math.floor(Math.random() * petals.length)],
      vx: (Math.random() - 0.5) * 1.5,
      vy: 0.8 + Math.random() * 1.2,
      rot: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 3,
      sway: Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.7 + Math.random() * 0.3,
    });
  }

  if (petalAnimId) cancelAnimationFrame(petalAnimId);

  function drawPetals() {
    cctx.clearRect(0, 0, c.width, c.height);
    let alive = false;

    for (const p of petalPieces) {
      p.x += p.vx + Math.sin(p.phase + p.y * 0.02) * p.sway;
      p.y += p.vy;
      p.rot += p.rotSpeed;
      p.opacity -= 0.002;

      if (p.opacity <= 0 || p.y > c.height + 30) continue;
      alive = true;

      cctx.save();
      cctx.translate(p.x, p.y);
      cctx.rotate((p.rot * Math.PI) / 180);
      cctx.globalAlpha = Math.max(0, p.opacity);
      cctx.font = `${p.size}px serif`;
      cctx.textAlign = 'center';
      cctx.textBaseline = 'middle';
      cctx.fillText(p.text, 0, 0);
      cctx.restore();
    }

    if (alive) {
      petalAnimId = requestAnimationFrame(drawPetals);
    } else {
      cctx.clearRect(0, 0, c.width, c.height);
    }
  }

  drawPetals();
}

// ===== 点香 =====
function lightIncense() {
  if (incenseLit) return;
  incenseLit = true;

  incenseStick.classList.add('lit');
  incenseLabel.classList.add('lit');
  incenseBtn.classList.add('lit');
  incenseBtn.innerHTML = '<span class="btn-emoji">🔥</span> 已上香';
  drawBtn.disabled = false;
  hint.textContent = '🙏 诚心许愿，然后摇签吧～';

  startSmoke();
}

// ===== 摇签 + 抽签 =====
function drawFortune() {
  if (drawing || !incenseLit || hasDrawn) return;
  drawing = true;
  drawBtn.disabled = true;
  hint.textContent = '🎋 正在摇签……';

  // 签筒摇晃
  fortuneContainer.classList.add('shaking');

  // 摇晃 1.5s
  setTimeout(() => {
    fortuneContainer.classList.remove('shaking');

    // 随机选一支签
    const idx = Math.floor(Math.random() * FORTUNES.length);
    const fortune = FORTUNES[idx];

    // 抽出一支签飞出
    const stickEls = sticksGroup.querySelectorAll('.stick');
    const flyIdx = Math.floor(Math.random() * stickEls.length);
    const flyStick = stickEls[flyIdx];
    flyStick.classList.add('fly-out');

    // 显示飞签
    setTimeout(() => {
      flyingStickNum.textContent = `#${String(idx + 1).padStart(2, '0')}`;
      flyingStick.classList.add('show');

      hint.textContent = '📜 正在解签……';

      // 1.2s 后显示结果
      setTimeout(() => {
        flyingStick.classList.remove('show');
        showResult(fortune);
        hasDrawn = true;
        drawing = false;
      }, 1200);
    }, 300);
  }, 1500);
}

// ===== 显示结果 =====
function showResult(fortune) {
  // 弹窗
  modalRibbon.textContent = fortune.level;
  modalRibbon.style.color = '#fff';
  modalRibbon.style.background = fortune.color;

  modalEmoji.textContent = fortune.emoji;
  modalSignText.textContent = fortune.text;
  modalPoem.textContent = fortune.poem;
  modalAdvice.textContent = fortune.advice;
  modalOverlay.classList.add('show');

  // 记录历史
  history.push(fortune);
  updateHistory();

  // 花瓣
  if (fortune.petals) {
    launchPetals();
  }

  drawBtn.textContent = '🙏 已求签';
}

function closeModal() {
  modalOverlay.classList.remove('show');
}

function resetFortune() {
  closeModal();
  hasDrawn = false;
  drawBtn.disabled = false;
  drawBtn.innerHTML = '<span class="btn-emoji">🎋</span> 求姻缘签';
  hint.textContent = '🙏 再次诚心许愿，摇签吧～';

  // 重置飞签
  flyingStick.classList.remove('show');

  // 重置签筒
  sticksGroup.querySelectorAll('.stick').forEach(s => s.classList.remove('fly-out'));
}

// ===== 历史记录 =====
function updateHistory() {
  historyDiv.innerHTML = '<div class="history-label">📋 求签记录</div>';
  history.slice().reverse().forEach(f => {
    const item = document.createElement('span');
    item.className = 'history-item';
    item.textContent = `${f.emoji} ${f.level} — ${f.text}`;
    historyDiv.appendChild(item);
  });
}

// ===== 事件绑定 =====
incenseBtn.addEventListener('click', lightIncense);
incenseArea.addEventListener('click', lightIncense);
drawBtn.addEventListener('click', drawFortune);
fortuneContainer.addEventListener('click', () => {
  if (!drawing && incenseLit && !hasDrawn) drawFortune();
});

modalBtn.addEventListener('click', resetFortune);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) resetFortune();
});

// 键盘快捷键
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (modalOverlay.classList.contains('show')) resetFortune();
  }
  if (e.key === ' ' || e.key === 'Enter') {
    if (modalOverlay.classList.contains('show')) {
      resetFortune();
    } else if (!incenseLit) {
      lightIncense();
    } else if (!hasDrawn && !drawing) {
      drawFortune();
    }
  }
});

// 窗口自适应
window.addEventListener('resize', () => {
  initSmokeCanvas();
  const c = petalCanvas;
  c.width = window.innerWidth;
  c.height = window.innerHeight;
});

// ===== 初始化 =====
initSmokeCanvas();
historyDiv.innerHTML = '<div class="history-label">📋 求签记录</div>';
