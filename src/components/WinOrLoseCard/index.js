// Write your code here.
import './index.css'

const WinOrLoseCard = props => {
  const {score, isWin, resetGame} = props
  const clickPlayAgain = () => {
    resetGame()
  }
  return (
    <div className="win-or-lose-container">
      {isWin ? (
        <>
          <img
            src="https://assets.ccbp.in/frontend/react-js/won-game-img.png"
            className="win-or-lose-image"
            alt="win or lose"
          />
          <h1 className="status">You Won</h1>
          <p className="score-text">Best Score</p>
          <p className="win-or-lose-score">{`${score}/12`}</p>
          <button className="play-again-button" onClick={clickPlayAgain}>
            Play Again
          </button>
        </>
      ) : (
        <>
          <img
            src="https://assets.ccbp.in/frontend/react-js/lose-game-img.png"
            className="win-or-lose-image"
            alt="win or lose"
          />
          <h1 className="status">You Lose</h1>
          <p className="score-text">Score</p>
          <p className="win-or-lose-score">{`${score}/12`}</p>
          <>
            <button className="play-again-button" onClick={clickPlayAgain}>
              Play Again
            </button>
          </>
        </>
      )}
    </div>
  )
}

export default WinOrLoseCard
