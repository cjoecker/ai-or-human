import { useMemo, useState } from 'react';
import { Flame } from 'lucide-react';
import passages from '../data/passages.json';
import { AnswerDialog } from '../components/AnswerDialog/AnswerDialog.jsx';
import { GameCard } from '../components/GameCard/GameCard.jsx';
import { ScoreScreen } from '../components/ScoreScreen/ScoreScreen.jsx';
import styles from './App.module.css';

const GAME_LENGTH = 10;

function shuffle(items) {
  const shuffledItems = [...items];

  for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffledItems[index], shuffledItems[swapIndex]] = [shuffledItems[swapIndex], shuffledItems[index]];
  }

  return shuffledItems;
}

function buildRoundOrder(previousRounds = []) {
  const nextRounds = shuffle(passages).slice(0, GAME_LENGTH);
  const hasRepeatedOrder =
    previousRounds.length === nextRounds.length &&
    nextRounds.every(({ id }, index) => id === previousRounds[index].id);

  if (hasRepeatedOrder && nextRounds.length > 1) {
    [nextRounds[0], nextRounds[1]] = [nextRounds[1], nextRounds[0]];
  }

  return nextRounds;
}

export function App() {
  const [rounds, setRounds] = useState(buildRoundOrder);
  const [roundIndex, setRoundIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const score = useMemo(
    () => answers.filter((answer) => answer.isCorrect).length,
    [answers],
  );

  const currentPassage = rounds[roundIndex];

  const handleAnswer = (answer) => {
    if (result) return;

    const nextResult = {
      answer,
      isCorrect: answer === currentPassage.authorType,
      passage: currentPassage,
    };

    setAnswers((currentAnswers) => [...currentAnswers, nextResult]);
    setResult(nextResult);
  };

  const handleContinue = () => {
    if (roundIndex === GAME_LENGTH - 1) {
      setResult(null);
      setIsFinished(true);
      return;
    }

    setRoundIndex((currentIndex) => currentIndex + 1);
    setResult(null);
  };

  const handleRestart = () => {
    setRounds((currentRounds) => buildRoundOrder(currentRounds));
    setRoundIndex(0);
    setAnswers([]);
    setResult(null);
    setIsFinished(false);
  };

  return (
    <main className={styles.app}>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="header">
        <a className="brand" href="./" aria-label="Hot or Bot home">
          <span className="brand-mark" aria-hidden="true">
            <Flame size={21} fill="currentColor" strokeWidth={2.2} />
          </span>
          <span>HOT OR BOT</span>
        </a>

        {!isFinished && (
          <p className="score" aria-label={`Current score: ${score}`}>
            GOOD SWIPES <strong>{score}</strong>
          </p>
        )}
      </header>

      <section className="content" aria-live="polite">
        {isFinished ? (
          <ScoreScreen
            answers={answers}
            score={score}
            total={GAME_LENGTH}
            onRestart={handleRestart}
          />
        ) : (
          <>
            <div className="intro">
              <p className="eyebrow">PROFILE {String(roundIndex + 1).padStart(2, '0')} OF 10</p>
              <h1>Hot or bot?</h1>
              <p className="dek">Human chaos or machine charm? Trust your red-flag radar.</p>
            </div>

            <GameCard
              passage={currentPassage.text}
              round={roundIndex + 1}
              total={GAME_LENGTH}
              onAnswer={handleAnswer}
            />
          </>
        )}
      </section>

      <footer className="footer">
        <span>10 suspicious bios</span>
        <span aria-hidden="true">•</span>
        <span>Zero actual dates</span>
      </footer>

      {result && (
        <AnswerDialog
          isLastRound={roundIndex === GAME_LENGTH - 1}
          result={result}
          onContinue={handleContinue}
        />
      )}
    </main>
  );
}
