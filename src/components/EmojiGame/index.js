/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.

import './index.css'
import {Component} from 'react'
import EmojiCard from '../EmojiCard'
import NavBar from '../NavBar'
import WinOrLoseCard from '../WinOrLoseCard'

class EmojiGame extends Component {
  state = {
    score: 0,
    topScore: 0,
    selectedItems: [],
    showWinorLoseCard: false,
    isWin: false,
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  selectedItem = emojiName => {
    const {selectedItems, score, topScore} = this.state
    if (selectedItems.includes(emojiName)) {
      this.setState({selectedItems: [], showWinorLoseCard: true})
    } else if (selectedItems.length + 1 === 12) {
      this.setState({
        score: 12,
        topScore: 12,
        selectedItems: [],
        showWinorLoseCard: true,
        isWin: true,
      })
    } else {
      this.setState(prevState => ({
        score: prevState.score + 1,
        topScore: Math.max(prevState.score + 1, topScore),
        selectedItems: [...prevState.selectedItems, emojiName],
      }))
    }
  }

  resetGame = () => {
    this.setState(prevState => ({
      topScore: Math.max(prevState.score, prevState.topScore),
      score: 0,
      selectedItems: [],
      showWinorLoseCard: false,
      isWin: false,
    }))
  }

  render() {
    const {score, topScore, showWinorLoseCard, isWin} = this.state
    const shuffledList = this.shuffledEmojisList()

    return (
      <>
        <NavBar
          score={score}
          topScore={topScore}
          showWinorLoseCard={showWinorLoseCard}
        />
        <div className="emoji-game-container">
          {showWinorLoseCard ? (
            <WinOrLoseCard
              score={score}
              isWin={isWin}
              resetGame={this.resetGame}
            />
          ) : (
            <>
              <h1 className="game-heading">Emojify: The Memory Game</h1>
              <ul className="list-container">
                {shuffledList.map(eachItem => (
                  <EmojiCard
                    cardItem={eachItem}
                    selectedItem={this.selectedItem}
                    key={eachItem.emojiName}
                  />
                ))}
              </ul>
            </>
          )}
        </div>
      </>
    )
  }
}

export default EmojiGame
