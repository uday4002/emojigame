// Write your code here.
import './index.css'

const EmojiCard = props => {
  const {cardItem, selectedItem} = props
  const {emojiName, emojiUrl} = cardItem
  const onSelect = () => {
    selectedItem(emojiName)
  }
  return (
    <li className="emoji-card-item">
      <button onClick={onSelect} className="emoji-button">
        <img src={emojiUrl} alt={emojiName} className="emoji-image" />
      </button>
    </li>
  )
}

export default EmojiCard
