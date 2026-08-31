import styles from './ProgressBar.module.css';

export function ProgressBar({ round, total }) {
  const progress = (round / total) * 100;

  return (
    <div className={styles.progressBar}>
      <div
        className="track"
        role="progressbar"
        aria-label="Game progress"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={round}
      >
        <span className="fill" style={{ width: `${progress}%` }} />
      </div>
      <span className="count">
        {round} of {total}
      </span>
    </div>
  );
}
