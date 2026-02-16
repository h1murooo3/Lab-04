import React, { useState } from 'react'
import './ArticleItem.css'

// ArticleItem Component
// Displays individual article with toggle functionality
function ArticleItem({ article, onClickRemove }) {
  // Local state for article expansion (moved from parent)
  const [isOpened, setIsOpened] = useState(false)

  // Toggle article summary visibility
  const onClickToggle = (e) => {
    e.preventDefault()
    setIsOpened(!isOpened)
  }

  return (
    <li className="article-item">
      <a
        href={`#${article.id}`}
        title="Toggle Summary"
        onClick={onClickToggle}
        className="article-title-link"
      >
        {article.title}
      </a>
      <button
        onClick={() => onClickRemove(article.id)}
        className="remove-button"
      >
        x
      </button>
      <p
        style={{ display: isOpened ? 'block' : 'none' }}
        className="article-summary"
      >
        {article.summary}
      </p>
    </li>
  )
}

export default ArticleItem

