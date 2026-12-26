import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { INITIAL_ARTICLES } from '../../data/articlesData.js';

export const ArticleDetailPage = () => {
  const { slug } = useParams();
  const article = INITIAL_ARTICLES.find(a => a.slug === slug || a.id === slug);

  if (!article) {
    return (
      <div className="container py-5 text-center">
        <i className="bi bi-file-earmark-x text-warning display-3"></i>
        <h3 className="fw-bold text-dark mt-3">Article Not Found</h3>
        <p className="text-muted">The career advice guide you are looking for does not exist.</p>
        <Link to="/career-advice" className="btn btn-yjk-primary mt-2">
          Back to Career Advice
        </Link>
      </div>
    );
  }

  const related = INITIAL_ARTICLES.filter(a => a.id !== article.id && a.category === article.category).slice(0, 3);

  return (
    <div className="py-4">
      <div className="container">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small text-muted">
            <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/career-advice" className="text-decoration-none">Career Advice</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{article.title}</li>
          </ol>
        </nav>

        <div className="row g-4 justify-content-center">
          <div className="col-lg-8">
            <article className="bg-white p-4 p-md-5 rounded-3 border shadow-xs mb-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="badge bg-primary-subtle text-primary">
                  {article.category}
                </span>
                <span className="text-muted small">&bull;</span>
                <span className="text-muted small">
                  <i className="bi bi-clock me-1"></i> {article.readTime}
                </span>
                <span className="text-muted small">&bull;</span>
                <span className="text-muted small">Published {article.date}</span>
              </div>

              <h1 className="fw-bold text-dark display-6 mb-3" style={{ fontSize: '2rem' }}>
                {article.title}
              </h1>

              {/* Author header */}
              <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3 border mb-4">
                <div
                  className="rounded-circle text-white d-flex align-items-center justify-content-center fw-bold"
                  style={{ width: '44px', height: '44px', backgroundColor: 'var(--yjk-primary)' }}
                >
                  <i className="bi bi-person-fill fs-5"></i>
                </div>
                <div>
                  <div className="fw-bold text-dark small">{article.author}</div>
                  <div className="text-muted small">YJK Career Insights Research Team</div>
                </div>
              </div>

              <div className="lead text-secondary mb-4" style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
                {article.excerpt}
              </div>

              {/* Formatted body */}
              <div
                className="article-body text-secondary"
                style={{ lineHeight: 1.8, fontSize: '0.98rem' }}
              >
                {article.content.split('\n\n').map((block, i) => {
                  if (block.startsWith('### ')) {
                    return <h3 key={i} className="fw-bold text-dark mt-4 mb-3 fs-5">{block.replace('### ', '')}</h3>;
                  }
                  if (block.startsWith('#### ')) {
                    return <h4 key={i} className="fw-bold text-dark mt-3 mb-2 fs-6">{block.replace('#### ', '')}</h4>;
                  }
                  if (block.startsWith('> ')) {
                    return (
                      <blockquote key={i} className="border-start border-4 border-primary ps-3 py-2 bg-light my-3 text-dark fst-italic">
                        {block.replace('> ', '')}
                      </blockquote>
                    );
                  }
                  return <p key={i} className="mb-3">{block}</p>;
                })}
              </div>

              {/* Tags */}
              <div className="pt-4 border-top mt-4">
                <span className="small fw-bold text-dark me-2">Related Topics:</span>
                {article.tags?.map((t, idx) => (
                  <span key={idx} className="badge bg-light text-secondary border me-1 mb-1">
                    #{t}
                  </span>
                ))}
              </div>
            </article>

            {/* Related articles */}
            {related.length > 0 && (
              <div className="mt-4">
                <h5 className="fw-bold text-dark mb-3">Related Guides</h5>
                <div className="row g-3">
                  {related.map(rel => (
                    <div key={rel.id} className="col-md-6">
                      <div className="card p-3 border rounded-3 h-100 bg-white">
                        <span className="badge bg-teal-subtle text-teal small align-self-start mb-2">
                          {rel.category}
                        </span>
                        <h6 className="fw-bold text-dark mb-2">
                          <Link to={`/career-advice/${rel.slug}`} className="text-dark text-decoration-none hover-primary">
                            {rel.title}
                          </Link>
                        </h6>
                        <span className="small text-muted mt-auto">
                          {rel.readTime} &bull; Read article &rarr;
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
