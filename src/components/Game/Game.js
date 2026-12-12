import { useState } from "react";
import GuessInput from "../GuessInput";
import GuessResults from "../GuessResults";
import { sample } from "../../utils";
import { WORDS } from "../../data";
import { GAME_STATUS, NUM_OF_GUESSES_ALLOWED } from "../../constants";
import WonBanner from "../WonBanner/WonBanner";
import LostBanner from "../LostBanner/LostBanner";

function Game() {
  const [answer, setAnswer] = useState(sample(WORDS));
  const [guesses, setGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState(GAME_STATUS.RUNNING);

  function onRestart() {
    setGuesses([]);
    setGameStatus(GAME_STATUS.RUNNING);
    // Pick a new random answer on restart
    setAnswer(sample(WORDS));
  }

  function handleNewGuess(newGuess) {
    const newGuessState = [...guesses, newGuess];
    setGuesses(newGuessState);

    if (newGuess === answer) {
      setGameStatus(GAME_STATUS.WON);
    } else if (newGuessState.length >= NUM_OF_GUESSES_ALLOWED) {
      setGameStatus(GAME_STATUS.LOST);
    }
  }

  return (
    <>
      {gameStatus !== GAME_STATUS.RUNNING && (
        <button onClick={onRestart}>Restart</button>
      )}
      <GuessResults guesses={guesses} answer={answer} />
      <GuessInput onNewGuess={handleNewGuess} gameStatus={gameStatus} />

      {gameStatus === GAME_STATUS.WON && (
        <WonBanner numOfGuesses={guesses.length} />
      )}
      {gameStatus === GAME_STATUS.LOST && <LostBanner answer={answer} />}
    </>
  );
}

export default Game;
