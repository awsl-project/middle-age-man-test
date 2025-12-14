import { useState } from 'react';
import { questions, getResult, levels } from './data/questions';
import type { Question } from './data/questions';
import './App.css';

type Page = 'start' | 'test' | 'loading' | 'result';

interface Answer {
  questionId: number;
  questionText: string;
  score: number;
  optionText: string;
}

// 打乱选项顺序，但"以上都不是"固定在最后
const shuffleOptions = (question: Question) => {
  const noneOption = question.options.find(o => o.text === '以上都不是');
  const otherOptions = question.options.filter(o => o.text !== '以上都不是');
  const shuffled = [...otherOptions].sort(() => Math.random() - 0.5);
  if (noneOption) {
    shuffled.push(noneOption);
  }
  return { ...question, options: shuffled };
};

function App() {
  const [page, setPage] = useState<Page>('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showDetail, setShowDetail] = useState(false);

  // 打乱后的题目（每次开始测试时重新打乱）
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);

  const currentQuestion = shuffledQuestions[currentIndex];
  const totalScore = answers.reduce((sum, a) => sum + a.score, 0);
  const result = getResult(totalScore, answers.length || 1);

  // 根据用户选择生成动态描述
  const getTopHobbies = () => {
    // 过滤掉"以上都不是"的选项，按分数排序取前3个
    const validAnswers = answers
      .filter(a => a.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    if (validAnswers.length === 0) {
      return '你还保持着年轻的心态，中年男人的世界离你还很远。好好享受青春吧！';
    }

    const hobbies = validAnswers.map(a => a.optionText).join('、');
    return `${hobbies}...这些都是你的中年男人特征！`;
  };

  const handleStart = () => {
    // 打乱题目顺序，并打乱每道题的选项顺序
    const shuffledQ = [...questions]
      .sort(() => Math.random() - 0.5)
      .map(q => shuffleOptions(q));
    setShuffledQuestions(shuffledQ);
    setPage('test');
    setCurrentIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setShowFeedback(false);
    setShowDetail(false);
  };

  const handleSelectOption = (index: number) => {
    if (!showFeedback) {
      setSelectedOption(index);
      setShowFeedback(true);
    }
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    const option = currentQuestion.options[selectedOption];
    const newAnswer: Answer = {
      questionId: currentQuestion.id,
      questionText: currentQuestion.question,
      score: option.score,
      optionText: option.text
    };

    const newAnswers = [...answers, newAnswer];
    setAnswers(newAnswers);

    if (currentIndex < shuffledQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      // 显示 loading 动画
      setPage('loading');
      setTimeout(() => {
        setPage('result');
      }, 1500);
    }
  };

  const handleRestart = () => {
    setPage('start');
    setCurrentIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setShowFeedback(false);
    setShowDetail(false);
  };

  const handleShare = () => {
    const hobbiesDesc = getTopHobbies();
    const shareText = `我在【中年男人等级测试】中获得了「${result.title}」称号！${result.emoji}\n${hobbiesDesc}\n快来测测你的中年男人等级吧～\n${window.location.href}`;
    navigator.clipboard.writeText(shareText).then(() => {
      alert('✅ 已复制到剪贴板！可以直接粘贴分享给朋友啦～');
    }).catch(() => {
      alert('📋 请手动复制以下内容分享：\n\n' + shareText);
    });
  };

  const getScoreFeedback = (score: number) => {
    if (score >= 6) return { emoji: '☀️', text: '超然物外！' };
    if (score >= 5) return { emoji: '🔧', text: '骨灰级选择！' };
    if (score >= 4) return { emoji: '🍷', text: '品味不俗！' };
    if (score >= 3) return { emoji: '🎮', text: '有点东西！' };
    if (score >= 2) return { emoji: '🎣', text: '初窥门径！' };
    if (score >= 1) return { emoji: '🚗', text: '年轻人的选择！' };
    return { emoji: '🌟', text: '还很年轻嘛！' };
  };

  // 开始页面
  if (page === 'start') {
    return (
      <div className="container">
        <div className="start-page">
          <h1 className="main-title">中年男人等级测试</h1>
          <p className="subtitle">10道题测出你的中年男人段位</p>
          <div className="level-preview">
            {levels.map(level => (
              <span key={level.key} className="level-tag">
                {level.emoji} {level.name}
              </span>
            ))}
          </div>
          <button className="btn-primary" onClick={handleStart}>
            开始测试
          </button>
          <p className="credit">灵感来源：@wang_xiaolou</p>
        </div>
      </div>
    );
  }

  // 测试页面
  if (page === 'test') {
    if (!currentQuestion) return null;

    const feedback = selectedOption !== null
      ? getScoreFeedback(currentQuestion.options[selectedOption].score)
      : null;

    return (
      <div className="container">
        <div className="test-page">
          {/* 进度条 */}
          <div className="progress-bar">
            <div className="progress-info">
              <span>第 {currentIndex + 1} / {shuffledQuestions.length} 题</span>
              <span>{Math.round(((currentIndex + 1) / shuffledQuestions.length) * 100)}%</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${((currentIndex + 1) / shuffledQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* 问题卡片 */}
          <div className="question-card">
            <h2 className="question-text">{currentQuestion.question}</h2>

            {!showFeedback ? (
              <div className="options-list">
                {currentQuestion.options.map((option, index) => (
                  <button
                    key={index}
                    className="option-btn"
                    onClick={() => handleSelectOption(index)}
                  >
                    <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                    <span className="option-text">{option.text}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="feedback-section">
                {/* 只显示选中的选项 */}
                <div className="selected-answer">
                  <span className="selected-answer-label">你的选择：</span>
                  <span className="selected-answer-text">
                    {selectedOption !== null && currentQuestion.options[selectedOption].text}
                  </span>
                </div>
                <div className="feedback-content">
                  <span className="feedback-emoji">{feedback?.emoji}</span>
                  <span className="feedback-text">{feedback?.text}</span>
                </div>
                <button className="btn-primary btn-full" onClick={handleNext}>
                  {currentIndex < shuffledQuestions.length - 1 ? '下一题' : '查看结果'}
                </button>
              </div>
            )}
          </div>

          {/* 底部 */}
          <div className="test-footer">
            <button className="btn-text" onClick={handleRestart}>
              重新开始
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Loading 页面
  if (page === 'loading') {
    return (
      <div className="container">
        <div className="loading-page">
          <div className="loading-spinner" />
          <p className="loading-text">正在分析你的中年男人等级...</p>
        </div>
      </div>
    );
  }

  // 结果页面
  const levelIndex = levels.findIndex(l => l.key === result.level);

  return (
    <div className="container">
      <div className="result-page">
        <div className="result-emoji">{result.emoji}</div>
        <h2 className="result-title">{result.title}</h2>
        <p className="result-desc">{getTopHobbies()}</p>

        {/* 等级进度条 */}
        <div className="level-progress">
          <div className="level-bar">
            {levels.map((level, index) => (
              <div
                key={level.key}
                className={`level-dot ${index <= levelIndex ? 'active' : ''} ${index === levelIndex ? 'current' : ''}`}
                title={level.name}
              >
                <span className="level-dot-emoji">{level.emoji}</span>
              </div>
            ))}
            <div
              className="level-fill"
              style={{ width: `${(levelIndex / (levels.length - 1)) * 100}%` }}
            />
          </div>
          <div className="level-labels">
            <span>入门</span>
            <span>超神</span>
          </div>
        </div>

        {/* 分数显示 */}
        <div className="score-card">
          <div className="score-item">
            <span className="score-value">{result.avgScore.toFixed(1)}</span>
            <span className="score-label">平均分</span>
          </div>
          <div className="score-divider" />
          <div className="score-item">
            <span className="score-value">{totalScore}</span>
            <span className="score-label">总分</span>
          </div>
          <div className="score-divider" />
          <div className="score-item">
            <span className="score-value">{answers.length}</span>
            <span className="score-label">答题数</span>
          </div>
        </div>

        {/* 答题详情 */}
        <div className="detail-section">
          <button
            className="detail-toggle"
            onClick={() => setShowDetail(!showDetail)}
          >
            {showDetail ? '收起答题详情 ▲' : '查看答题详情 ▼'}
          </button>

          {showDetail && (
            <div className="detail-list">
              {answers.map((answer, index) => (
                <div key={answer.questionId} className="detail-item">
                  <div className="detail-question">
                    <span className="detail-index">{index + 1}.</span>
                    {answer.questionText}
                  </div>
                  <div className="detail-answer">
                    <span className="detail-option">{answer.optionText}</span>
                    <span className={`detail-score score-${answer.score >= 5 ? 'high' : answer.score >= 3 ? 'mid' : 'low'}`}>
                      +{answer.score}分
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="result-actions">
          <button className="btn-share" onClick={handleShare}>
            分享结果
          </button>
          <button className="btn-primary" onClick={handleRestart}>
            再测一次
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
