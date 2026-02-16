import React from 'react'
import './AddArticle.css'

// AddArticle Component
// Form for adding new articles
function AddArticle({ name, title, summary, onChangeTitle, onChangeSummary, onClickAdd }) {
  return (
    <section className="add-article">
      <h1>{name}</h1>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={onChangeTitle}
        className="article-input"
      />
      <input
        type="text"
        placeholder="Summary"
        value={summary}
        onChange={onChangeSummary}
        className="article-input"
      />
      <button onClick={onClickAdd} className="add-button">
        Add
      </button>
    </section>
  )
}

export default AddArticle

