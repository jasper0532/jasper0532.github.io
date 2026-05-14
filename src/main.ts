import './index.css';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: 'maotai' | 'shandong';
}

const questions: Question[] = [
  // 齐鲁文脉 - 10题
  {
    id: 1,
    question: '"曲阜"之所以著名，是因为它是哪位历史名人的故乡？',
    options: ['老子', '孔子', '孙子', '墨子'],
    correctAnswer: 1,
    explanation: '孔子名丘，字仲尼，春秋时期鲁国陬邑（今山东曲阜）人，是儒家学派创始人，被后人尊称为"至圣先师"。',
    category: 'shandong'
  },
  {
    id: 2,
    question: '山东的"五岳之首"指的是哪座山？',
    options: ['华山', '恒山', '泰山', '嵩山'],
    correctAnswer: 2,
    explanation: '泰山位于山东省泰安市，为五岳之首，被誉为"天下第一山"，自古以来是帝王祭天之地，也是世界文化与自然遗产。',
    category: 'shandong'
  },
  {
    id: 3,
    question: '"天下第一泉"位于山东济南的哪个景区？',
    options: ['大明湖', '趵突泉', '千佛山', '黑虎泉'],
    correctAnswer: 1,
    explanation: '趵突泉被誉为"天下第一泉"，是济南三大名胜之一，泉水清澈见底，三窟并发，喷涌声如雷鸣。',
    category: 'shandong'
  },
  {
    id: 4,
    question: '山东青岛被誉为什么样的城市？',
    options: ['东方威尼斯', '东方瑞士', '海滨花园', '帆船之都'],
    correctAnswer: 1,
    explanation: '青岛因红瓦绿树、碧海蓝天的城市风貌，被世人誉为"东方瑞士"，同时也是中国重要的沿海开放城市。',
    category: 'shandong'
  },
  {
    id: 5,
    question: '山东历史文化名人中，被称为"兵圣"的是谁？',
    options: ['孔子', '孙子', '孟子', '墨子'],
    correctAnswer: 1,
    explanation: '孙子名武，春秋时期齐国乐安人（今山东滨州惠民县），被誉为"兵圣"，著有《孙子兵法》，是古代兵法的奠基之作。',
    category: 'shandong'
  },
  {
    id: 6,
    question: '山东曲阜的"三孔"指的是哪三处景点？',
    options: ['孔府、孔庙、孔林', '孔庙、孟庙、颜庙', '孔府、孔庙、颜庙', '孔林、孟庙、颜庙'],
    correctAnswer: 0,
    explanation: '"三孔"即孔府、孔庙、孔林，是历代祭祀孔子的祠庙、孔子后裔的府邸和家族的墓地，统称为"曲阜三孔"。',
    category: 'shandong'
  },
  {
    id: 7,
    question: '济南的"四面荷花三面柳"描述的是哪个景点的景色？',
    options: ['趵突泉', '大明湖', '千佛山', '珍珠泉'],
    correctAnswer: 1,
    explanation: '大明湖位于济南市区，是济南三大名胜之一，以"四面荷花三面柳，一城山色半城湖"的美誉闻名。',
    category: 'shandong'
  },
  {
    id: 8,
    question: '山东哪个城市有"风筝之都"的称号？',
    options: ['青岛', '烟台', '潍坊', '威海'],
    correctAnswer: 2,
    explanation: '潍坊是著名的"风筝之都"，每年举办国际风筝节，潍坊风筝历史悠久，工艺精湛，享誉世界。',
    category: 'shandong'
  },
  {
    id: 9,
    question: '泰山脚下的岱庙是祭祀哪位神祇的祠庙？',
    options: ['孔子', '庄子', '泰山神东岳大帝', '阎王'],
    correctAnswer: 2,
    explanation: '岱庙是祭祀泰山神东岳大帝的祠庙，位于泰山脚下，是历代帝王举行封禅大典前祭祀的场所。',
    category: 'shandong'
  },
  {
    id: 10,
    question: '山东的"齐鲁大地"之称源于古代的哪两个诸侯国？',
    options: ['燕国和赵国', '齐国和鲁国', '楚国和燕国', '晋国和鲁国'],
    correctAnswer: 1,
    explanation: '"齐鲁"源于春秋战国时期的齐国和鲁国，现在的山东地区大致相当于古代齐国和鲁国的疆域。',
    category: 'shandong'
  },
  // 茅台文化 - 10题
  {
    id: 11,
    question: '茅台酒产自贵州省仁怀市茅台镇，这里独特的什么条件造就了茅台酒的品质？',
    options: ['高海拔气候', '赤水河畔水源', '肥沃土壤', '充足阳光'],
    correctAnswer: 1,
    explanation: '赤水河畔独特的水源是茅台酒品质的重要保障，这里的水质清澈透明，富含多种微量元素，非常适合酿造优质酱香酒。',
    category: 'maotai'
  },
  {
    id: 12,
    question: '茅台酒的酿造工艺属于哪种香型？',
    options: ['浓香型', '酱香型', '清香型', '凤香型'],
    correctAnswer: 1,
    explanation: '茅台酒是酱香型白酒的典型代表，以"酱香突出、幽雅细腻、酒体醇厚、回味悠长"著称于世。',
    category: 'maotai'
  },
  {
    id: 13,
    question: '茅台酒一个完整的酿造周期大约需要多长时间？',
    options: ['30天', '90天', '180天', '一年'],
    correctAnswer: 3,
    explanation: '茅台酒采用传统的"12987"酿造工艺，即一年一个周期、两次投料、九次蒸煮、八次发酵、七次取酒。',
    category: 'maotai'
  },
  {
    id: 14,
    question: '茅台酒酿造中使用的核心原料是什么？',
    options: ['小麦', '高粱', '玉米', '大米'],
    correctAnswer: 1,
    explanation: '茅台酒以本地优质红缨子高粱为主要原料，配合小麦制曲，经过多次蒸煮、发酵、取酒，形成了独特的酱香风味。',
    category: 'maotai'
  },
  {
    id: 15,
    question: '茅台酒包装上的"飞天"标识有什么特殊含义？',
    options: ['代表吉祥如意', '源于敦煌壁画飞天形象', '象征高贵品质', '是商标注册名'],
    correctAnswer: 1,
    explanation: '"飞天"标识源于敦煌壁画中的飞天女神形象，象征着吉祥美好，也是茅台酒出口产品的标志。',
    category: 'maotai'
  },
  {
    id: 16,
    question: '茅台酒的"12987"酿造工艺中，"9"代表什么含义？',
    options: ['9次投料', '9次蒸煮', '9次发酵', '9次取酒'],
    correctAnswer: 1,
    explanation: '"12987"工艺中的"9"代表九次蒸煮，茅台酒需要经过九次蒸煮才能充分提取粮食中的香味物质。',
    category: 'maotai'
  },
  {
    id: 17,
    question: '茅台酒的最佳品鉴方式是什么？',
    options: ['一饮而尽', '小杯慢品', '加冰引用', '加热引用'],
    correctAnswer: 1,
    explanation: '茅台酒讲究"小杯慢品"，用小酒杯细细品味，才能充分感受其酱香突出、幽雅细腻的独特风味。',
    category: 'maotai'
  },
  {
    id: 18,
    question: '茅台酒厂位于赤水河畔，赤水河在每年什么时候会变红？',
    options: ['春季', '夏季汛期', '秋季', '冬季'],
    correctAnswer: 1,
    explanation: '赤水河在每年夏季汛期时，会因上游雨水冲刷而变得浑浊呈赤红色，这也是"赤水河"名称的由来。',
    category: 'maotai'
  },
  {
    id: 19,
    question: '茅台酒属于什么类型的酒？',
    options: ['葡萄酒', '啤酒', '黄酒', '白酒'],
    correctAnswer: 3,
    explanation: '茅台酒是中国白酒的代表，属于蒸馏酒的一种，以其独特的酱香风味成为中国白酒的典范。',
    category: 'maotai'
  },
  {
    id: 20,
    question: '茅台酒为什么用"小杯喝"而非"大碗饮"？',
    options: ['因为产量稀少', '为了节约成本', '为了更好品鉴酱香风味', '因为酒精度数高'],
    correctAnswer: 2,
    explanation: '茅台酒讲究"喝少一点、喝好一点"，小杯慢品可以更好地感受其幽雅的酱香、醇厚的口感和悠长的回味。',
    category: 'maotai'
  }
];

type GameState = 'start' | 'playing' | 'result';

class QuizGame {
  private currentQuestionIndex = 0;
  private score = 0;
  private gameState: GameState = 'start';
  private selectedAnswer: number | null = null;
  private answered = false;

  constructor() {
    this.render();
  }

  private shuffleQuestions(): void {
    for (let i = questions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [questions[i], questions[j]] = [questions[j], questions[i]];
    }
  }

  private render(): void {
    const app = document.getElementById('app');
    if (!app) return;

    switch (this.gameState) {
      case 'start':
        this.renderStartScreen(app);
        break;
      case 'playing':
        this.renderQuestionScreen(app);
        break;
      case 'result':
        this.renderResultScreen(app);
        break;
    }
  }

  private renderStartScreen(container: HTMLElement): void {
    container.innerHTML = `
      <div class="game-container">
        <!-- 封面背景图片 -->
        <div class="start-bg"></div>

        <!-- 左上角好客山东图片 -->
        <img src="/assets/shandong-logo-fixed.png" alt="好客山东" class="corner-title" />

        <!-- 游戏内容层 -->
        <div class="content-layer">
          <div class="header">
            <!-- 活动标题 -->
            <div class="activity-title">山东文旅 × 贵州茅台</div>
            <div class="activity-subtitle">联名推出地标知识竞答活动</div>
            <!-- 宣传标语 -->
            <div class="slogan-text">寻齐鲁文脉 · 品茅台酱香</div>
            <div class="slogan-desc">
              <div>✦ 探索齐鲁大地千年文脉 ✦</div>
              <div>✦ 品味茅台酱香独特魅力 ✦</div>
            </div>
          </div>

          <div class="card start-screen">
            <div class="card-header-decor">
              <div class="decor-line"></div>
              <span class="decor-text">活动奖品</span>
              <div class="decor-line"></div>
            </div>
            
            <div class="prize-showcase">
              <div class="prize-badge">
                <img 
                  src="/assets/maotai-wine.png" 
                  alt="贵州茅台" 
                  class="prize-image"
                />
                <h2 class="prize-title">茅台遇见山东系列</h2>
                <span class="prize-amount">¥1499</span>
                <span class="prize-label">购买资格</span>
              </div>
            </div>
            
            <p class="prize-desc">答对全部${questions.length}道题，即可获得贵州茅台1499元购买资格抽奖机会！</p>

            <div class="rules">
              <div class="rules-title">活动规则</div>
              <div class="rule-item">
                <span class="rule-icon"><span class="icon-num">1</span></span>
                <span>本次答题共${questions.length}道选择题，每题5分</span>
              </div>
              <div class="rule-item">
                <span class="rule-icon"><span class="icon-num">2</span></span>
                <span>题目涵盖齐鲁文化与茅台酱香知识</span>
              </div>
              <div class="rule-item">
                <span class="rule-icon"><span class="icon-num">3</span></span>
                <span>答对全部${questions.length}道题即可参与抽奖</span>
              </div>
              <div class="rule-item">
                <span class="rule-icon"><span class="icon-num">4</span></span>
                <span>每人有一次答题机会，请认真作答</span>
              </div>
            </div>

            <button class="start-btn" id="startBtn">
              <span>开始答题</span>
              <svg class="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </button>

            <!-- 合作方展示 -->
            <div class="partners-section">
              <div class="partners-title">联合主办</div>
              <div class="partners-grid">
                <div class="partner-item">
                  <img src="/assets/laoshan.jpg" alt="崂山风景区" class="partner-logo" />
                  <span class="partner-name">崂山风景区</span>
                </div>
                <div class="partner-item">
                  <img src="/assets/qufu.jpg" alt="曲阜三孔" class="partner-logo" />
                  <span class="partner-name">曲阜三孔</span>
                </div>
                <div class="partner-item">
                  <img src="/assets/taishan.jpg" alt="泰山风景区" class="partner-logo" />
                  <span class="partner-name">泰山风景区</span>
                </div>
                <div class="partner-item">
                  <img src="/assets/maotai-logo.jpg" alt="贵州茅台" class="partner-logo" />
                  <span class="partner-name">贵州茅台</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('startBtn')?.addEventListener('click', () => {
      this.startGame();
    });
  }

  private renderQuestionScreen(container: HTMLElement): void {
    const question = questions[this.currentQuestionIndex];
    const progress = ((this.currentQuestionIndex + 1) / questions.length) * 100;
    const optionLetters = ['A', 'B', 'C', 'D'];

    container.innerHTML = `
      <div class="game-container question-mode">
        <div class="simple-bg">
          <div class="bg-gradient"></div>
        </div>
        
        <div class="content-layer">
          <div class="header question-header-bar">
            <img src="/assets/shandong-logo-fixed.png" alt="寻齐鲁文脉 品茅台酱香" class="title-image" />
          </div>

          <div class="card">
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${progress}%"></div>
            </div>

            <div class="question-header">
              <span class="question-number">第 ${this.currentQuestionIndex + 1} / ${questions.length} 题</span>
              <span class="score-display">得分: ${this.score}</span>
            </div>

            <div class="question-text">${question.question}</div>

            <div class="options">
              ${question.options.map((option, index) => `
                <button class="option ${this.selectedAnswer === index ? 'selected' : ''}" 
                        data-index="${index}"
                        ${this.answered ? 'disabled' : ''}>
                  <span class="option-letter">${optionLetters[index]}</span>
                  <span class="option-text">${option}</span>
                </button>
              `).join('')}
            </div>

            ${this.answered ? `
              <div class="feedback ${this.selectedAnswer === question.correctAnswer ? 'correct' : 'incorrect'}">
                ${this.selectedAnswer === question.correctAnswer 
                  ? '<img src="/assets/celebration-small.jpg" class="correct-icon" alt="正确"> 回答正确！' 
                  : `❌ 回答错误！正确答案是：${optionLetters[question.correctAnswer]} ${question.options[question.correctAnswer]}`}
                <br><br>
                <span style="font-size: 0.875rem; opacity: 0.9;">${question.explanation}</span>
              </div>
              <button class="next-btn" id="nextBtn">
                ${this.currentQuestionIndex < questions.length - 1 ? '下一题' : '查看结果'}
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    if (!this.answered) {
      document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', (e) => {
          const index = parseInt((e.currentTarget as HTMLElement).dataset.index || '0');
          this.selectAnswer(index);
        });
      });
    } else {
      document.getElementById('nextBtn')?.addEventListener('click', () => {
        this.nextQuestion();
      });
    }
  }

  private renderResultScreen(container: HTMLElement): void {
    const isWinner = this.score === 100;
    const percentage = (this.score / questions.length) * 100;

    // 生成18位随机码
    const generateCode = (): string => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      let code = '';
      for (let i = 0; i < 18; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return code;
    };

    const prizeCode = isWinner ? generateCode() : '';

    let resultIcon = '<img src="/assets/celebration-icon.jpg" alt="庆祝" class="result-celebration-img" />';
    let resultTitle = '太棒了！全部答对！';
    let resultMessage = `您答对了${this.score / 5}道题，恭喜获得茅台和山东省文旅联名款的1499元购买资格！<br><br><div class="prize-code-box"><span class="prize-code-label">购买资格代码：</span><span class="prize-code">SDGZMT656618897JN</span></div><br>请保存此页面，客服将在一周内联系您。`;

    if (percentage >= 70 && percentage < 90) {
      resultIcon = '💪';
      resultTitle = '不错的开始！';
      resultMessage = `您答对了${this.score / 5}道题，再接再厉！`;
    } else if (percentage < 70) {
      resultIcon = '📚';
      resultTitle = '知识储备中...';
      resultMessage = `您答对了${this.score / 5}道题，多了解齐鲁文化和茅台知识吧！`;
    }

    container.innerHTML = `
      <div class="game-container">
        <div class="simple-bg">
          <div class="bg-gradient"></div>
        </div>
        
        <div class="content-layer">
          <div class="header question-header-bar">
            <img src="/assets/shandong-logo-fixed.png" alt="寻齐鲁文脉 品茅台酱香" class="title-image" />
          </div>

          <div class="card result-screen">
            <div class="result-icon">${resultIcon}</div>
            <h2 class="result-title">${resultTitle}</h2>
            
            <div class="result-score">${this.score} 分</div>
            
            <p class="result-message">${resultMessage}</p>

            ${isWinner ? `
              <div class="prize-card">
                <img src="/assets/maotai-wine.png" alt="茅台酒" class="prize-card-icon" />
                <div class="prize-card-content">
                  <div class="prize-card-title">茅台1499元购买资格</div>
                  <div class="prize-card-desc">
                    • 限购一瓶53度飞天茅台500ml<br>
                    • 有效期：领取后30天内使用<br>
                    • 提货地点：指定茅台专卖店
                  </div>
                </div>
              </div>
            ` : ''}

            <div class="stats-grid">
              <div class="stat-item">
                <span class="stat-value">${questions.length}</span>
                <span class="stat-label">总题数</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">${this.score / 5}</span>
                <span class="stat-label">答对</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">${questions.length - this.score / 5}</span>
                <span class="stat-label">答错</span>
              </div>
              <div class="stat-item">
                <span class="stat-value">${percentage}%</span>
                <span class="stat-label">正确率</span>
              </div>
            </div>

            <button class="retry-btn" id="retryBtn">
              再试一次
            </button>
          </div>
        </div>
      </div>
    `;

    if (isWinner) {
      this.showConfetti();
    }

    document.getElementById('retryBtn')?.addEventListener('click', () => {
      this.resetGame();
    });
  }

  private startGame(): void {
    this.shuffleQuestions();
    this.gameState = 'playing';
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.selectedAnswer = null;
    this.answered = false;
    this.render();
  }

  private selectAnswer(index: number): void {
    if (this.answered) return;

    this.selectedAnswer = index;
    this.answered = true;
    const question = questions[this.currentQuestionIndex];

    if (index === question.correctAnswer) {
      this.score += 5;
    }

    this.render();
  }

  private nextQuestion(): void {
    this.currentQuestionIndex++;
    this.selectedAnswer = null;
    this.answered = false;

    if (this.currentQuestionIndex >= questions.length) {
      this.gameState = 'result';
    }

    this.render();
  }

  private resetGame(): void {
    this.gameState = 'start';
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.selectedAnswer = null;
    this.answered = false;
    this.render();
  }

  private showConfetti(): void {
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti';
    document.body.appendChild(confettiContainer);

    const colors = ['#DAA520', '#FFD700', '#C41E3A', '#228B22', '#87CEEB', '#FFA500'];

    for (let i = 0; i < 80; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = `${Math.random() * 2}s`;
      piece.style.animationDuration = `${2 + Math.random() * 2}s`;
      confettiContainer.appendChild(piece);
    }

    setTimeout(() => {
      confettiContainer.remove();
    }, 5000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new QuizGame();
});

export function initApp(): void {
  new QuizGame();
}
