import React, { useState } from 'react'
import AddArticle from './AddArticle'
import ArticleList from './ArticleList'
import './ArticleManager.css'

// ArticleManager Component
// Manages articles state and coordinates child components
function ArticleManager() {
  // Articles array state
  const [articles, setArticles] = useState([])

  // Form inputs state
  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')

  // Add new article
  const onClickAdd = () => {
    if (title.trim() && summary.trim()) {
      const newArticle = {
        id: Date.now(),
        title: title.trim(),
        summary: summary.trim()
      }
      setArticles([...articles, newArticle])
      setTitle('')
      setSummary('')
    }
  }

  // Remove article by ID
  const onClickRemove = (id) => {
    setArticles(articles.filter(article => article.id !== id))
  }

  return (
    <div className="article-manager">
      <AddArticle
        name="Articles"
        title={title}
        summary={summary}
        onChangeTitle={(e) => setTitle(e.target.value)}
        onChangeSummary={(e) => setSummary(e.target.value)}
        onClickAdd={onClickAdd}
      />
      <ArticleList
        articles={articles}
        onClickRemove={onClickRemove}
      />
    </div>
  )
}

export default ArticleManager

