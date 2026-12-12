import { useState } from "react";
import { WORD_LENGTH, GAME_STATUS } from "../../constants";

const INITIAL_GUESS = "";

function GuessInput({ onNewGuess, gameStatus }) {
  const [newGuess, setNewGuess] = useState(INITIAL_GUESS);

  function handleChange(e) {
    const nextGuess = String(e.target.value).toUpperCase();
    setNewGuess(nextGuess);
  }

  function handleSubmit(e) {
    e.preventDefault();
    onNewGuess(newGuess);
    setNewGuess(INITIAL_GUESS);
  }

  return (
    <form className="guess-input-wrapper" onSubmit={handleSubmit}>
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        required
        id="guess-input"
        type="text"
        value={newGuess}
        onChange={handleChange}
        maxLength={WORD_LENGTH}
        minLength={WORD_LENGTH}
        pattern={`[A-Z]{${WORD_LENGTH}}`}
        title={`Your guess must be a ${WORD_LENGTH}-letter word`}
        disabled={gameStatus !== GAME_STATUS.RUNNING}
      />
    </form>
  );
}

export default GuessInput;
