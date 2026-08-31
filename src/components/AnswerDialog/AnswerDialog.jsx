import { useEffect, useRef } from 'react';
import { ArrowRight, Bot, ExternalLink, Heart, UserRound, X } from 'lucide-react';
import styles from './AnswerDialog.module.css';

export function AnswerDialog({ isLastRound, result, onContinue }) {
  const buttonRef = useRef(null);
  const { isCorrect, passage } = result;
  const isHuman = passage.authorType === 'human';

  useEffect(() => {
    buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onContinue();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onContinue]);

  return (
    <div className={styles.answerDialog} role="presentation">
      <div className="backdrop" aria-hidden="true" />
      <section
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="result-title"
        data-is-correct={isCorrect}
      >
        <div className="status-icon" aria-hidden="true">
          {isCorrect ? <Heart size={30} fill="currentColor" strokeWidth={2.6} /> : <X size={30} strokeWidth={2.6} />}
        </div>

        <p className="kicker">{isCorrect ? "IT'S A MATCH" : 'ROMANCE SCAM'}</p>
        <h2 id="result-title">{isCorrect ? 'Your instincts are hot.' : 'You got catfished.'}</h2>
        <p className="answer-copy">
          This bio came from{' '}
          <strong>
            {isHuman ? <UserRound size={17} aria-hidden="true" /> : <Bot size={17} aria-hidden="true" />}
            {isHuman ? 'a human with Wi-Fi' : 'an AI with commitment issues'}
          </strong>
          .
        </p>

        {isHuman && (
          <a className="source" href={passage.sourceUrl} target="_blank" rel="noreferrer">
            <span>
              <small>The receipts</small>
              <strong>View the original profile on {passage.attribution}</strong>
            </span>
            <ExternalLink size={18} aria-hidden="true" />
          </a>
        )}

        <button ref={buttonRef} type="button" className="continue" onClick={onContinue}>
          {isLastRound ? 'Reveal my dating IQ' : 'Keep swiping'}
          <ArrowRight size={19} aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
