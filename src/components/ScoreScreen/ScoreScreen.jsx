import { Bot, Check, RotateCcw, Sparkles, UserRound, X } from 'lucide-react';
import styles from './ScoreScreen.module.css';

function getVerdict(score, total) {
  const percentage = score / total;

  if (percentage === 1) {
    return ['Human lie detector', "You can spot a bot before it says 'meaningful conversations'."];
  }
  if (percentage >= 0.8) {
    return ['Swipe savant', 'Your red-flag radar is frighteningly well calibrated.'];
  }
  if (percentage >= 0.6) {
    return ['Dateable instincts', 'You caught most bots, but a suspiciously perfect bio can still turn your head.'];
  }
  return ['Emotionally available to robots', 'The bots had game. Maybe ask your next match to identify a traffic light.'];
}

export function ScoreScreen({ answers, score, total, onRestart }) {
  const [title, description] = getVerdict(score, total);
  const percentage = Math.round((score / total) * 100);

  return (
    <section className={styles.scoreScreen}>
      <div className="celebration" aria-hidden="true">
        <Sparkles size={20} />
        Your dating report
        <Sparkles size={20} />
      </div>

      <div className="score-card">
        <div className="score-ring" style={{ '--score': `${percentage * 3.6}deg` }}>
          <div className="score-inner">
            <strong>{score}</strong>
            <span>out of {total}</span>
          </div>
        </div>

        <div className="result-copy">
          <p className="eyebrow">BOT-DETECTION SCORE</p>
          <h1>{title}</h1>
          <p>{description}</p>
          <button type="button" onClick={onRestart}>
            <RotateCcw size={18} aria-hidden="true" />
            Shuffle the dating pool
          </button>
        </div>
      </div>

      <div className="recap-wrapper">
        <div className="recap-heading">
          <h2>Your swipe history</h2>
          <span>{percentage}% chemistry accuracy</span>
        </div>

        <ol className="recap-list">
          {answers.map(({ isCorrect, passage }, index) => (
            <li key={passage.id}>
              <span className="round-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="author">
                {passage.authorType === 'human' ? (
                  <UserRound size={16} aria-hidden="true" />
                ) : (
                  <Bot size={16} aria-hidden="true" />
                )}
                {passage.authorType === 'human' ? 'Human' : 'AI'}
              </span>
              <span className="result" data-is-correct={isCorrect}>
                {isCorrect ? <Check size={15} aria-hidden="true" /> : <X size={15} aria-hidden="true" />}
                {isCorrect ? 'Nailed it' : 'Catfished'}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
