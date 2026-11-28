import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { INITIAL_ARTICLES } from '../../data/articlesData.js';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export const CareerAdvicePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Resume', 'Interview', 'Salary', 'Career Growth', 'Skills'];

  const filteredArticles = useMemo(() => {
    return INITIAL_ARTICLES.filter((article) => {
      const matchCat = selectedCategory === 'All' || article.category === selectedCategory;
      const matchSearch =
        !searchTerm.trim() ||
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.tags?.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));

      return matchCat && matchSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="py-4">
      <div className="container">
        {/* Header */}
        <div className="text-center py-4 mb-4">
          <span className="text-uppercase small fw-bold text-teal">Expert Insights</span>
          <h1 className="fw-bold text-dark fs-2 mb-2">YJK Career Advice & Industry Intelligence</h1>
          <p className="text-secondary mx-auto" style={{ maxWidth: '600px' }}>
            Actionable strategies on technical resumes, system design interviews, equity negotiation, and career growth.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-3 rounded-3 border mb-4 shadow-xs">
          <div className="row g-2 align-items-center">
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0 text-muted">
                  <i className="bi bi-search text-primary"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 bg-light"
                  placeholder="Search career topics, interviews, resumes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="col-md-6">
              <div className="d-flex gap-1 flex-wrap justify-content-md-end">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`btn btn-sm ${
                      selectedCategory === cat
                        ? 'btn-yjk-primary'
                        : 'btn-outline-secondary'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Articles Grid */}
        <div className="row g-4">
          {filteredArticles.length > 0 ? (
            filteredArticles.map((article) => (
              <div key={article.id} className="col-lg-4 col-md-6">
                <div className="card h-100 border rounded-3 p-4 yjk-card-hover d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge bg-primary-subtle text-primary small">
                        {article.category}
                      </span>
                      <span className="text-muted small">
                        <i className="bi bi-clock me-1"></i> {article.readTime}
                      </span>
                    </div>

                    <h5 className="fw-bold text-dark mb-2">
                      <Link
                        to={`/career-advice/${article.slug}`}
                        className="text-dark text-decoration-none hover-primary"
                      >
                        {article.title}
                      </Link>
                    </h5>

                    <p className="small text-secondary mb-3" style={{ lineHeight: 1.6 }}>
                      {article.excerpt}
                    </p>

                    <div className="mb-3">
                      {article.tags?.slice(0, 3).map((tag, i) => (
                        <span key={i} className="skill-pill">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-top d-flex justify-content-between align-items-center small">
                    <span className="text-muted">{article.author.split(',')[0]}</span>
                    <Link
                      to={`/career-advice/${article.slug}`}
                      className="text-primary fw-semibold text-decoration-none"
                    >
                      Read Guide &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12">
              <EmptyState
                icon="bi-journal-x"
                title="No articles match your query"
                message="Try searching for a different keyword or switch to 'All' categories."
                actionText="Reset Search"
                onAction={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
