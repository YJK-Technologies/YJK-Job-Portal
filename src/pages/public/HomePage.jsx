import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useJobs } from '../../context/JobContext.jsx';
import { JOB_CATEGORIES, LOCATIONS, EXPERIENCE_RANGES } from '../../data/categoriesSkillsData.js';
import { JobCard } from '../../components/jobs/JobCard.jsx';

export const HomePage = () => {
  const { jobs, companies } = useJobs();
  const navigate = useNavigate();

  // Search Bar State
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [experience, setExperience] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (keyword.trim()) queryParams.set('keyword', keyword.trim());
    if (location) queryParams.set('location', location);
    if (experience) queryParams.set('experience', experience);
    navigate(`/jobs?${queryParams.toString()}`);
  };

  const featuredJobs = jobs.filter(j => j.status === 'Active' && j.isFeatured).slice(0, 4);
  const latestJobs = jobs.filter(j => j.status === 'Active').slice(0, 6);
  const topCompanies = companies.slice(0, 6);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="yjk-hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-8 mx-auto text-center">
              <span className="badge bg-teal-subtle text-teal border px-3 py-2 rounded-pill fw-semibold mb-3">
                <i className="bi bi-patch-check-fill me-1"></i> Over 1,200+ Verified Enterprise Roles
              </span>
              <h1 className="display-5 fw-extrabold text-dark mb-3" style={{ letterSpacing: '-0.03em' }}>
                Find Your Next Career Move on <span style={{ color: 'var(--yjk-primary)' }}>YJK Job Portal</span>
              </h1>
              <p className="lead text-secondary mb-4 mx-auto" style={{ maxWidth: '640px', fontSize: '1.1rem' }}>
                Connect with leading technology innovators, fintech pioneers, and global enterprises. Search roles tailored to your exact experience, salary expectations, and skills.
              </p>

              {/* Main Search Bar */}
              <div className="yjk-search-box text-start mb-4">
                <form onSubmit={handleSearch} className="row g-2 align-items-center">
                  <div className="col-md-5 col-12">
                    <div className="input-group">
                      <span className="input-group-text bg-transparent border-0 text-muted ps-3">
                        <i className="bi bi-search fs-6 text-primary"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control border-0 ps-1"
                        placeholder="Job title, skill, or company..."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="col-md-3 col-6 border-start-md">
                    <div className="input-group">
                      <span className="input-group-text bg-transparent border-0 text-muted ps-2">
                        <i className="bi bi-geo-alt fs-6 text-secondary"></i>
                      </span>
                      <select
                        className="form-select border-0 ps-1 text-secondary"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      >
                        <option value="">Any Location</option>
                        {LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="col-md-2 col-6 border-start-md">
                    <select
                      className="form-select border-0 text-secondary"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                    >
                      <option value="">Experience</option>
                      {EXPERIENCE_RANGES.map((exp, idx) => (
                        <option key={idx} value={exp.label}>
                          {exp.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-2 col-12">
                    <button type="submit" className="btn btn-yjk-primary w-100 py-2">
                      Search Jobs
                    </button>
                  </div>
                </form>
              </div>

              {/* Quick Tags */}
              <div className="d-flex align-items-center justify-content-center gap-2 flex-wrap small text-muted">
                <span className="fw-semibold">Popular Searches:</span>
                {['React.js', 'Python', 'DevOps', 'Fresher', 'Remote', 'Product Manager'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      if (tag === 'Fresher') navigate('/jobs?fresher=true');
                      else if (tag === 'Remote') navigate('/jobs?workMode=Remote');
                      else navigate(`/jobs?keyword=${tag}`);
                    }}
                    className="btn btn-sm btn-light border py-0 px-2 rounded-pill text-secondary"
                    style={{ fontSize: '0.75rem' }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Counter Bar */}
      <section className="py-4 bg-white border-bottom">
        <div className="container">
          <div className="row g-3 text-center">
            <div className="col-md-3 col-6">
              <h3 className="fw-bold mb-0 text-dark">3,500+</h3>
              <p className="text-muted small mb-0">Active Job Openings</p>
            </div>
            <div className="col-md-3 col-6 border-start-md">
              <h3 className="fw-bold mb-0 text-teal">450+</h3>
              <p className="text-muted small mb-0">Verified Companies</p>
            </div>
            <div className="col-md-3 col-6 border-start-md">
              <h3 className="fw-bold mb-0 text-dark">120,000+</h3>
              <p className="text-muted small mb-0">Registered Job Seekers</p>
            </div>
            <div className="col-md-3 col-6 border-start-md">
              <h3 className="fw-bold mb-0 text-primary">85%</h3>
              <p className="text-muted small mb-0">Interview Placement Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Job Categories */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <span className="text-uppercase small fw-bold text-teal">Browse By Function</span>
              <h2 className="fw-bold text-dark mb-0">Explore Popular Categories</h2>
            </div>
            <Link to="/jobs" className="btn btn-yjk-outline-primary btn-sm d-none d-sm-inline-flex">
              View All Jobs <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>

          <div className="row g-3">
            {JOB_CATEGORIES.map((cat) => (
              <div key={cat.id} className="col-lg-3 col-md-4 col-sm-6">
                <Link
                  to={`/jobs?keyword=${encodeURIComponent(cat.name.split('&')[0].trim())}`}
                  className="card p-3 border rounded-3 h-100 text-decoration-none yjk-card-hover"
                >
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="rounded-3 p-2 d-flex align-items-center justify-content-center text-primary"
                      style={{ width: '48px', height: '48px', backgroundColor: 'var(--yjk-primary-light)', fontSize: '1.3rem' }}
                    >
                      <i className={`bi ${cat.icon}`}></i>
                    </div>
                    <div>
                      <h6 className="fw-bold text-dark mb-1 small">{cat.name}</h6>
                      <span className="text-muted small">{cat.count} Openings</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-5 bg-white border-top border-bottom">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <span className="text-uppercase small fw-bold text-warning">Handpicked Roles</span>
              <h2 className="fw-bold text-dark mb-0">Featured Career Opportunities</h2>
            </div>
            <Link to="/jobs" className="btn btn-yjk-outline-primary btn-sm">
              Explore All <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>

          <div className="row g-3">
            {featuredJobs.map((job) => (
              <div key={job.id} className="col-lg-6 col-12">
                <JobCard job={job} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Jobs Section */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <span className="text-uppercase small fw-bold text-primary">Recently Posted</span>
              <h2 className="fw-bold text-dark mb-0">Latest Job Openings</h2>
            </div>
            <Link to="/jobs" className="btn btn-yjk-outline-primary btn-sm">
              See 30+ Listings
            </Link>
          </div>

          <div className="row g-3">
            {latestJobs.map((job) => (
              <div key={job.id} className="col-lg-6 col-12">
                <JobCard job={job} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Hiring Companies */}
      <section className="py-5 bg-white border-top border-bottom">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4">
            <div>
              <span className="text-uppercase small fw-bold text-teal">Industry Leaders</span>
              <h2 className="fw-bold text-dark mb-0">Top Companies Hiring Now</h2>
            </div>
            <Link to="/companies" className="btn btn-yjk-outline-primary btn-sm">
              View All Companies
            </Link>
          </div>

          <div className="row g-3">
            {topCompanies.map((company) => (
              <div key={company.id} className="col-lg-4 col-md-6">
                <div className="card p-3 border rounded-3 h-100 yjk-card-hover">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div
                      className="rounded-3 text-white d-flex align-items-center justify-content-center fw-bold"
                      style={{ width: '48px', height: '48px', backgroundColor: company.logoBg || 'var(--yjk-primary)' }}
                    >
                      {company.logo}
                    </div>
                    <div>
                      <h6 className="fw-bold text-dark mb-0">{company.name}</h6>
                      <div className="d-flex align-items-center gap-1 small text-muted">
                        <i className="bi bi-star-fill text-warning" style={{ fontSize: '0.8rem' }}></i>
                        <span className="fw-semibold text-dark">{company.rating}</span>
                        <span>({company.reviewCount} reviews)</span>
                      </div>
                    </div>
                  </div>
                  <p className="small text-secondary mb-3 text-truncate-2" style={{ height: '38px', lineHeight: 1.4 }}>
                    {company.tag}
                  </p>
                  <div className="d-flex justify-content-between align-items-center pt-2 border-top small">
                    <span className="badge bg-teal-subtle text-teal">
                      {company.openPositionsCount || 3} Open Positions
                    </span>
                    <Link to={`/companies/${company.id}`} className="text-primary fw-semibold text-decoration-none">
                      View Company &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="text-uppercase small fw-bold text-primary">Simple & Transparent</span>
            <h2 className="fw-bold text-dark">How YJK Job Portal Works</h2>
          </div>

          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="p-4 bg-white rounded-3 border h-100">
                <div
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 text-primary bg-primary-subtle-custom"
                  style={{ width: '64px', height: '64px', fontSize: '1.5rem' }}
                >
                  <i className="bi bi-person-check-fill"></i>
                </div>
                <h5 className="fw-bold text-dark mb-2">1. Build Your Profile</h5>
                <p className="text-muted small mb-0">
                  Create your candidate profile, showcase verified technical skills, and upload an ATS-compatible resume.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 bg-white rounded-3 border h-100">
                <div
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 text-teal bg-teal-subtle"
                  style={{ width: '64px', height: '64px', fontSize: '1.5rem' }}
                >
                  <i className="bi bi-funnel-fill"></i>
                </div>
                <h5 className="fw-bold text-dark mb-2">2. Match & Apply</h5>
                <p className="text-muted small mb-0">
                  Filter by location, compensation, experience, and work mode. Apply to verified jobs with a single click.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-4 bg-white rounded-3 border h-100">
                <div
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3 text-success bg-success-subtle"
                  style={{ width: '64px', height: '64px', fontSize: '1.5rem' }}
                >
                  <i className="bi bi-calendar-check-fill"></i>
                </div>
                <h5 className="fw-bold text-dark mb-2">3. Interview & Get Hired</h5>
                <p className="text-muted small mb-0">
                  Track your application status in real-time. Schedule technical interviews and receive competitive compensation offers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual CTA Section for Seekers and Employers */}
      <section className="py-5 bg-white border-top">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div
                className="p-4 p-lg-5 rounded-3 text-white h-100 d-flex flex-column justify-content-between"
                style={{ background: 'linear-gradient(135deg, var(--yjk-primary) 0%, var(--yjk-primary-gradient-end) 100%)' }}
              >
                <div>
                  <span className="badge bg-white text-dark small fw-bold mb-3">For Job Seekers</span>
                  <h3 className="fw-bold mb-3">Looking to Accelerate Your Tech Career?</h3>
                  <p className="text-light opacity-90 small mb-4" style={{ lineHeight: 1.6 }}>
                    Join over 120,000 professionals discovering high-growth engineering, design, and management opportunities.
                  </p>
                </div>
                <div>
                  <Link to="/register/seeker" className="btn btn-light text-primary fw-bold px-4 py-2">
                    Create Free Profile &rarr;
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div
                className="p-4 p-lg-5 rounded-3 text-white h-100 d-flex flex-column justify-content-between"
                style={{ background: 'linear-gradient(135deg, var(--yjk-secondary) 0%, var(--yjk-secondary-gradient-end) 100%)' }}
              >
                <div>
                  <span className="badge bg-white text-dark small fw-bold mb-3">For Employers</span>
                  <h3 className="fw-bold mb-3">Hiring Top Engineering & Product Talent?</h3>
                  <p className="text-light opacity-90 small mb-4" style={{ lineHeight: 1.6 }}>
                    Post jobs, search verified candidate resumes, and coordinate technical interview loops with zero platform friction.
                  </p>
                </div>
                <div>
                  <Link to="/register/recruiter" className="btn btn-light text-teal fw-bold px-4 py-2">
                    Post a Job Today &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
