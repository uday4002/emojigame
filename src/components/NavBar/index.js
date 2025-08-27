// Write your code here.
import './index.css'

const NavBar = props => {
  const {score, topScore, showWinorLoseCard} = props
  return (
    <div className="navbar-container">
      <div className="image-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
          className="logo-image"
        />
        <h1 className="navbar-heading">Emoji Game</h1>
      </div>
      {showWinorLoseCard ? (
        ''
      ) : (
        <div className="score-container">
          <p className="score">{`Score: ${score}`}</p>
          <p className="score">{`Top Score: ${topScore}`}</p>
        </div>
      )}
    </div>
  )
}

export default NavBar
