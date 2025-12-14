// 测试题目数据
export interface Question {
  id: number;
  question: string;
  options: {
    text: string;
    score: number; // 1-7 分，对应入门到超神
  }[];
}

export const questions: Question[] = [
  {
    id: 1,
    question: "周末早上醒来，你第一件事想做什么？",
    options: [
      { text: "刷手机看新闻", score: 1 },
      { text: "去钓鱼/露营", score: 2 },
      { text: "研究路由器/NAS配置", score: 4 },
      { text: "遛鸟/下棋/打太极", score: 6 },
      { text: "找个地方晒太阳发呆", score: 7 },
      { text: "以上都不是", score: 0 }
    ]
  },
  {
    id: 2,
    question: "你最近在研究什么？",
    options: [
      { text: "汽车保养/手机参数", score: 1 },
      { text: "单反摄影/游戏主机", score: 2 },
      { text: "手办/航模/珊瑚缸", score: 3 },
      { text: "咖啡豆/红酒/茶叶", score: 4 },
      { text: "各种充电头/卫生纸品牌", score: 5 },
      { text: "以上都不是", score: 0 }
    ]
  },
  {
    id: 3,
    question: "朋友来家里做客，你最想展示什么？",
    options: [
      { text: "新买的电脑/手机", score: 1 },
      { text: "露营装备/钓鱼竿", score: 2 },
      { text: "书架上的手办/模型", score: 3 },
      { text: "音响系统/机械键盘", score: 4 },
      { text: "自己做的木工/各种工具", score: 5 },
      { text: "以上都不是", score: 0 }
    ]
  },
  {
    id: 4,
    question: "你的购物车里最可能有什么？",
    options: [
      { text: "数码产品/运动装备", score: 1 },
      { text: "户外用品/宠物用品", score: 2 },
      { text: "打印机/网线/路由器", score: 3 },
      { text: "智能马桶/洗烘一体机", score: 4 },
      { text: "炒锅/刀具/食用油", score: 5 },
      { text: "以上都不是", score: 0 }
    ]
  },
  {
    id: 5,
    question: "你最近在B站/抖音看什么内容？",
    options: [
      { text: "搞笑视频/游戏直播", score: 1 },
      { text: "钓鱼/露营/摩托vlog", score: 2 },
      { text: "历代官职/战机舰艇科普", score: 3 },
      { text: "欧美制度演变/宗族史", score: 4 },
      { text: "叙利亚局势/国际政治", score: 5 },
      { text: "以上都不是", score: 0 }
    ]
  },
  {
    id: 6,
    question: "和朋友聊天，你最可能聊什么话题？",
    options: [
      { text: "车/股票/工作", score: 1 },
      { text: "健身/三体/国际局势", score: 2 },
      { text: "区块链/数码产品评测", score: 3 },
      { text: "火箭发射/油画国画", score: 4 },
      { text: "哪个牌子的拖把好用", score: 5 },
      { text: "以上都不是", score: 0 }
    ]
  },
  {
    id: 7,
    question: "你觉得最能体现生活品质的是？",
    options: [
      { text: "跑步健身保持身材", score: 1 },
      { text: "养只猫狗陪伴", score: 2 },
      { text: "家里摆满收藏品", score: 3 },
      { text: "用好的花洒/马桶/床垫", score: 4 },
      { text: "厨房里的锅碗瓢盆都是好的", score: 5 },
      { text: "以上都不是", score: 0 }
    ]
  },
  {
    id: 8,
    question: "退休后你最想做什么？",
    options: [
      { text: "环游世界/学新技能", score: 1 },
      { text: "天天钓鱼/骑摩托", score: 2 },
      { text: "专心养鱼/养爬宠", score: 3 },
      { text: "研究家谱/练书法", score: 4 },
      { text: "遛鸟下棋打太极", score: 6 },
      { text: "找个公园晒太阳就行", score: 7 },
      { text: "以上都不是", score: 0 }
    ]
  },
  {
    id: 9,
    question: "你花钱最舍得在什么上面？",
    options: [
      { text: "电子产品/汽车", score: 1 },
      { text: "户外装备/相机", score: 2 },
      { text: "烧钱的爱好（航模/珊瑚缸）", score: 3 },
      { text: "提升生活品质的家电", score: 4 },
      { text: "好用的日用品（纸巾/食用油）", score: 5 },
      { text: "以上都不是", score: 0 }
    ]
  },
  {
    id: 10,
    question: "你觉得人生的终极智慧是什么？",
    options: [
      { text: "努力奋斗实现目标", score: 1 },
      { text: "培养爱好享受生活", score: 2 },
      { text: "深耕一个领域成为专家", score: 3 },
      { text: "追求品质活得精致", score: 4 },
      { text: "关注细节把小事做好", score: 5 },
      { text: "返璞归真大道至简", score: 6 },
      { text: "晒晒太阳就很好", score: 7 },
      { text: "以上都不是", score: 0 }
    ]
  }
];

// 根据平均分获取结果
export interface TestResult {
  level: string;
  title: string;
  description: string;
  emoji: string;
  avgScore: number;
}

export const getResult = (totalScore: number, questionCount: number): TestResult => {
  const avgScore = totalScore / questionCount;

  if (avgScore >= 6.5) {
    return {
      level: 'superGod',
      title: '超神级中年男人',
      description: '你已经看透了人生的本质，达到了"晒太阳"的最高境界。万物皆空，唯有阳光与躺椅。',
      emoji: '☀️',
      avgScore
    };
  }

  if (avgScore >= 5.5) {
    return {
      level: 'god',
      title: '神级中年男人',
      description: '遛鸟、下棋、打太极...你已经掌握了中年男人的终极奥义，返璞归真，大道至简。',
      emoji: '🧘',
      avgScore
    };
  }

  if (avgScore >= 4.5) {
    return {
      level: 'master',
      title: '骨灰级中年男人',
      description: '从NAS到木工，从卫生纸到食用油，你对生活品质有着极致的追求，每一个细节都要做到最好。',
      emoji: '🔧',
      avgScore
    };
  }

  if (avgScore >= 3.5) {
    return {
      level: 'expert',
      title: '高手级中年男人',
      description: '咖啡、红酒、机械键盘...你的品味已经超越了普通人，开始追求生活中的仪式感。',
      emoji: '🍷',
      avgScore
    };
  }

  if (avgScore >= 2.5) {
    return {
      level: 'veteran',
      title: '老鸟级中年男人',
      description: '手办、航模、珊瑚缸...你的爱好开始变得专业且烧钱，家人已经开始担心你了。',
      emoji: '🎮',
      avgScore
    };
  }

  if (avgScore >= 1.5) {
    return {
      level: 'intermediate',
      title: '进阶级中年男人',
      description: '钓鱼、露营、摩托...你开始享受中年男人的快乐，周末的时光变得丰富多彩。',
      emoji: '🎣',
      avgScore
    };
  }

  if (avgScore >= 0.5) {
    return {
      level: 'entry',
      title: '入门级中年男人',
      description: '汽车、手机、跑步...你刚刚踏入中年男人的世界，一切才刚刚开始。',
      emoji: '🚗',
      avgScore
    };
  }

  return {
    level: 'youth',
    title: '青春少年',
    description: '恭喜你！你还保持着年轻的心态，中年男人的世界离你还很远。好好享受青春吧！',
    emoji: '🌟',
    avgScore
  };
};

// 等级配置
export const levels = [
  { key: 'youth', name: '青春', emoji: '🌟' },
  { key: 'entry', name: '入门级', emoji: '🚗' },
  { key: 'intermediate', name: '进阶级', emoji: '🎣' },
  { key: 'veteran', name: '老鸟级', emoji: '🎮' },
  { key: 'expert', name: '高手级', emoji: '🍷' },
  { key: 'master', name: '骨灰级', emoji: '🔧' },
  { key: 'god', name: '神级', emoji: '🧘' },
  { key: 'superGod', name: '超神级', emoji: '☀️' }
];
