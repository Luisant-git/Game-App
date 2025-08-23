import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { startGameSession, endGameSession } from '../api/gameplay';
import './FindNumberGame.css';

const FindNumberGame = ({ product, onGameEnd }) => {
  const [gameSession, setGameSession] = useState(null);
  const [targetNumber, setTargetNumber] = useState(0);
  const [guess, setGuess] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = async () => {
    try {
      const session = await startGameSession(product.id);
      if (session.id) {
        setGameSession(session);
        setTargetNumber(Math.floor(Math.random() * 100) + 1);
        toast.success('Game started! Guess a number between 1-100');
      } else {
        toast.error(session.error || 'Failed to start game');
        onGameEnd();
      }
    } catch (error) {
      toast.error('Failed to start game');
      onGameEnd();
    }
  };

  const calculateScore = (attemptNumber) => {
    return Math.max(0, 110 - (attemptNumber * 10));
  };

  const handleGuess = () => {
    if (!guess || isNaN(guess) || guess < 1 || guess > 100) {
      toast.error('Please enter a valid number between 1-100');
      return;
    }

    const guessNumber = parseInt(guess);
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (guessNumber === targetNumber) {
      const finalScore = calculateScore(newAttempts);
      setScore(finalScore);
      setFeedback(`🎉 Correct! You found ${targetNumber} in ${newAttempts} attempts!`);
      setGameOver(true);
      endGame(finalScore);
    } else if (newAttempts >= 10) {
      setFeedback(`💀 Game Over! The number was ${targetNumber}`);
      setGameOver(true);
      endGame(0);
    } else {
      const hint = guessNumber < targetNumber ? 'Too low! 📈' : 'Too high! 📉';
      setFeedback(`${hint} (${10 - newAttempts} attempts left)`);
    }

    setGuess('');
  };

  const endGame = async (finalScore) => {
    try {
      await endGameSession(gameSession.id, finalScore);
      toast.success(`Game completed! Score: ${finalScore}`);
    } catch (error) {
      toast.error('Failed to save score');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleGuess();
    }
  };

  return (
    <div className="find-number-game">
      <div className="game-header">
        <h2>🎯 Find the Number</h2>
        <button onClick={onGameEnd} className="btn-back">← Back</button>
      </div>

      <div className="game-info">
        <div className="info-item">
          <span>Attempts: {attempts}/10</span>
        </div>
        <div className="info-item">
          <span>Current Score: {score}</span>
        </div>
      </div>

      <div className="game-content">
        <div className="game-instructions">
          <p>Guess a number between 1 and 100!</p>
          <p>Score: 100 points for 1st attempt, 90 for 2nd, and so on...</p>
        </div>

        {!gameOver ? (
          <div className="game-input">
            <input
              type="number"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter your guess"
              className="guess-input"
              min="1"
              max="100"
            />
            <button onClick={handleGuess} className="btn-guess">
              Guess!
            </button>
          </div>
        ) : (
          <div className="game-result">
            <h3>Final Score: {score}</h3>
            <button onClick={onGameEnd} className="btn-finish">
              Finish Game
            </button>
          </div>
        )}

        {feedback && (
          <div className="feedback">
            <p>{feedback}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FindNumberGame;