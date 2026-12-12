import { WORD_LENGTH } from "../../constants";
import { checkGuess } from "../../game-helpers";
import { range } from "../../utils";

function Guess({ guess, answer }) {
  const result = checkGuess(guess, answer);

  return (
    <p className="guess">
      {range(WORD_LENGTH).map((_, index) => {
        const letter = guess ? guess[index] : "";
        const status = result ? result[index].status : "";
        const className = status ? `cell ${status}` : "cell";

        return (
          <span key={index} className={className}>
            {letter}
          </span>
        );
      })}
    </p>
  );
}

export default Guess;
