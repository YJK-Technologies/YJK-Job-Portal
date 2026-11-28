import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { JOB_CATEGORIES, POPULAR_SKILLS, INDUSTRIES, LOCATIONS } from '../../data/categoriesSkillsData.js';
import { INITIAL_ARTICLES } from '../../data/articlesData.js';
import { useNotifications } from '../../context/NotificationContext.jsx';

export const CategoriesManagementPage = () => {
  const [categories, setCategories] = useState(JOB_CATEGORIES);
  const [newCat, setNewCat] = useState('');
  const { showToast } = useNotifications();

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newCat.trim()) return;
    const item = {
      id: `cat-${Date.now()}`,
      name: newCat.trim(),
      icon: 'bi-tag',
      count: 0
    };
    setCategories(prev => [...prev, item]);
    setNewCat('');
    showToast(`Added job category: ${item.name}`, 'success');
  };

  return (
    <div className="categories-mgmt-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Job Categories Management ({categories.length})</h3>
          <p className="text-muted small mb-0">Organize functions, icons, and job mapping rules</p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card p-4 border rounded-3 bg-white shadow-xs">
            <h5 className="fw-bold text-dark mb-3">Add Category</h5>
            <form onSubmit={handleAdd}>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Category Title</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Cybersecurity & InfoSec"
                  value={newCat}
                  onChange={(e) => setNewCat(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-yjk-primary btn-sm w-100">
                + Create Category
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
            <div className="table-responsive">
              <table className="table yjk-table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Category Name</th>
                    <th>Icon Class</th>
                    <th>Active Vacancies</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map(c => (
                    <tr key={c.id}>
                      <td>
                        <i className={`bi ${c.icon} me-2 text-primary`}></i>
                        <span className="fw-bold text-dark small">{c.name}</span>
                      </td>
                      <td><code>{c.icon}</code></td>
                      <td><span className="badge bg-light text-dark border">{c.count} Jobs</span></td>
                      <td className="text-end">
                        <button
                          onClick={() => {
                            setCategories(prev => prev.filter(x => x.id !== c.id));
                            showToast(`Removed category: ${c.name}`, 'info');
                          }}
                          className="btn btn-link text-danger p-0"
                        >
                          <i className="bi bi-trash3"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SkillsManagementPage = () => {
  const [skills, setSkills] = useState(POPULAR_SKILLS);
  const [inputSkill, setInputSkill] = useState('');
  const { showToast } = useNotifications();

  const handleAdd = (e) => {
    e.preventDefault();
    if (!inputSkill.trim() || skills.includes(inputSkill.trim())) return;
    setSkills(prev => [...prev, inputSkill.trim()]);
    setInputSkill('');
    showToast('New skill added to dictionary.', 'success');
  };

  return (
    <div className="skills-mgmt-page py-2">
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-1">Skills Dictionary Management ({skills.length})</h3>
        <p className="text-muted small mb-0">Governed vocabulary of technical and professional capabilities</p>
      </div>

      <div className="card p-4 border rounded-3 bg-white mb-4 shadow-xs">
        <form onSubmit={handleAdd} className="d-flex gap-2 mb-4" style={{ maxWidth: '500px' }}>
          <input
            type="text"
            className="form-control"
            placeholder="Add new skill (e.g. Rust, Kotlin, Spark)..."
            value={inputSkill}
            onChange={(e) => setInputSkill(e.target.value)}
          />
          <button type="submit" className="btn btn-yjk-primary flex-shrink-0">
            Add Skill
          </button>
        </form>

        <div className="d-flex flex-wrap gap-2">
          {skills.map((s, i) => (
            <span key={i} className="badge bg-light text-dark border p-2 d-flex align-items-center gap-2 small">
              <span>{s}</span>
              <button
                onClick={() => {
                  setSkills(prev => prev.filter(item => item !== s));
                  showToast(`Removed skill: ${s}`, 'info');
                }}
                className="btn btn-link text-danger p-0 border-0"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export const IndustriesManagementPage = () => {
  return (
    <div className="industries-mgmt-page py-2">
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-1">Industries Management ({INDUSTRIES.length})</h3>
        <p className="text-muted small mb-0">Platform sector classifications for corporate employers</p>
      </div>

      <div className="card p-4 border rounded-3 bg-white shadow-xs">
        <div className="row g-3">
          {INDUSTRIES.map((ind, i) => (
            <div key={i} className="col-md-4">
              <div className="p-3 bg-light rounded-3 border d-flex justify-content-between align-items-center small">
                <strong className="text-dark">{ind}</strong>
                <span className="badge bg-white text-secondary border">Active</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const LocationsManagementPage = () => {
  return (
    <div className="locations-mgmt-page py-2">
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-1">Geographic Locations ({LOCATIONS.length})</h3>
        <p className="text-muted small mb-0">Standardized municipal hubs and remote jurisdictions</p>
      </div>

      <div className="card p-4 border rounded-3 bg-white shadow-xs">
        <div className="row g-3">
          {LOCATIONS.map((loc, i) => (
            <div key={i} className="col-md-4">
              <div className="p-3 bg-light rounded-3 border d-flex justify-content-between align-items-center small">
                <span className="text-dark fw-semibold"><i className="bi bi-geo-alt me-1 text-primary"></i> {loc}</span>
                <span className="badge bg-white text-secondary border">Hub</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const CareerArticlesManagementPage = () => {
  return (
    <div className="career-articles-mgmt-page py-2">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h3 className="fw-bold text-dark mb-1">Career Articles & CMS ({INITIAL_ARTICLES.length})</h3>
          <p className="text-muted small mb-0">Editorial guides, interview frameworks, and compensation reports</p>
        </div>
        <Link to="/career-advice" className="btn btn-outline-secondary btn-sm">
          <i className="bi bi-eye me-1"></i> Public Library
        </Link>
      </div>

      <div className="card border rounded-3 bg-white shadow-xs overflow-hidden">
        <div className="table-responsive">
          <table className="table yjk-table align-middle mb-0">
            <thead>
              <tr>
                <th>Article Title</th>
                <th>Category</th>
                <th>Author</th>
                <th>Read Time</th>
                <th>Published</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {INITIAL_ARTICLES.map(a => (
                <tr key={a.id}>
                  <td>
                    <Link to={`/career-advice/${a.slug}`} className="fw-bold text-dark text-decoration-none">
                      {a.title}
                    </Link>
                  </td>
                  <td>
                    <span className="badge bg-primary-subtle text-primary small">{a.category}</span>
                  </td>
                  <td><span className="small text-secondary">{a.author.split(',')[0]}</span></td>
                  <td><span className="small text-muted">{a.readTime}</span></td>
                  <td><span className="small text-muted">{a.date}</span></td>
                  <td className="text-end">
                    <Link to={`/career-advice/${a.slug}`} className="btn btn-outline-secondary btn-sm py-1 px-2" style={{ fontSize: '0.78rem' }}>
                      Preview
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const ReportsAnalyticsPage = () => {
  const { jobs, applications, companies, candidates } = useJobs();

  return (
    <div className="reports-analytics-page py-2">
      <div className="mb-4">
        <h3 className="fw-bold text-dark mb-1">Platform Reports & Recruitment Analytics</h3>
        <p className="text-muted small mb-0">Hiring velocity, conversion rates, and salary distribution metrics</p>
      </div>

      {/* Analytics KPI row */}
      <div className="row g-3 mb-4">
        <div className="col-md-3 col-6">
          <div className="p-3 bg-white rounded-3 border">
            <span className="text-muted small">Average Time-to-Hire</span>
            <h4 className="fw-bold text-dark mt-1 mb-0">18.4 Days</h4>
            <span className="text-success small fw-semibold">&darr; 3.2 days vs last quarter</span>
          </div>
        </div>
        <div className="col-md-3 col-6">
          <div className="p-3 bg-white rounded-3 border">
            <span className="text-muted small">Application Conversion</span>
            <h4 className="fw-bold text-teal mt-1 mb-0">12.8%</h4>
            <span className="text-muted small">Applications to Interviews</span>
          </div>
        </div>
        <div className="col-md-3 col-6">
          <div className="p-3 bg-white rounded-3 border">
            <span className="text-muted small">Average Base Salary</span>
            <h4 className="fw-bold text-primary mt-1 mb-0">₹18.5 LPA</h4>
            <span className="text-muted small">Across active listings</span>
          </div>
        </div>
        <div className="col-md-3 col-6">
          <div className="p-3 bg-white rounded-3 border">
            <span className="text-muted small">Offer Acceptance Rate</span>
            <h4 className="fw-bold text-success mt-1 mb-0">88.2%</h4>
            <span className="text-muted small">Final stage candidate offers</span>
          </div>
        </div>
      </div>

      {/* Salary Distribution Bar chart */}
      <div className="card p-4 border rounded-3 bg-white shadow-xs mb-4">
        <h5 className="fw-bold text-dark mb-3">Salary Range Distribution</h5>
        <div className="p-4 bg-light rounded-3 border">
          <div className="d-flex justify-content-between align-items-end" style={{ height: '160px' }}>
            {[
              { label: '₹3-6L', count: 4, pct: 15 },
              { label: '₹6-12L', count: 6, pct: 25 },
              { label: '₹12-20L', count: 9, pct: 38 },
              { label: '₹20-35L', count: 11, pct: 46 },
              { label: '₹35L+', count: 4, pct: 18 }
            ].map((s, idx) => (
              <div key={idx} className="text-center flex-fill">
                <div className="d-flex justify-content-center align-items-end mb-2" style={{ height: '120px' }}>
                  <div
                    className="bg-primary rounded-top"
                    style={{ width: '40px', height: `${s.pct * 2}%` }}
                    title={`${s.count} Jobs in range`}
                  ></div>
                </div>
                <strong className="small text-dark d-block">{s.label}</strong>
                <span className="text-muted small" style={{ fontSize: '0.75rem' }}>{s.count} Jobs</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
