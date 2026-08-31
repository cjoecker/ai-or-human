import { Bot, Flame, Heart, MapPin } from 'lucide-react';
import { ProgressBar } from '../ProgressBar/ProgressBar.jsx';
import styles from './GameCard.module.css';

export function GameCard({ passage, round, total, onAnswer }) {
  return (
    <article className={styles.gameCard}>
      <div className="profile-header">
        <span className="avatar" aria-hidden="true">
          <Flame size={25} fill="currentColor" strokeWidth={2.2} />
        </span>
        <span className="profile-copy">
          <strong>Mystery match</strong>
          <small>
            <MapPin size={13} aria-hidden="true" /> 1 swipe away
          </small>
        </span>
        <span className="bio-number">PROFILE #{String(round).padStart(2, '0')}</span>
      </div>

      <div className="passage-wrapper">
        <span className="section-label">ABOUT ME</span>
        <span className="quote-mark" aria-hidden="true">
          “
        </span>
        <blockquote>{passage}</blockquote>
      </div>

      <ProgressBar round={round} total={total} />

      <div className="prompt-wrapper">
        <span className="rule" />
        <p>Who typed this masterpiece?</p>
        <span className="rule" />
      </div>

      <div className="actions">
        <button type="button" className="answer ai" onClick={() => onAnswer('ai')}>
          <span className="icon-wrapper" aria-hidden="true">
            <Bot size={24} strokeWidth={2} />
          </span>
          <span className="label-wrapper">
            <strong>Bot</strong>
            <small>Silicon smooth-talker</small>
          </span>
        </button>

        <button type="button" className="answer human" onClick={() => onAnswer('human')}>
          <span className="icon-wrapper" aria-hidden="true">
            <Heart size={24} fill="currentColor" strokeWidth={2} />
          </span>
          <span className="label-wrapper">
            <strong>Human</strong>
            <small>Organic oversharing</small>
          </span>
        </button>
      </div>
    </article>
  );
}
