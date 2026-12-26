import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useJobs } from '../../context/JobContext.jsx';
import { INDUSTRIES, LOCATIONS } from '../../data/categoriesSkillsData.js';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export const CompaniesPage = () => {
  const { companies } = useJobs();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  const filteredCompanies = useMemo(() => {
    return companies.filter(c => {
      const matchSearch = !searchTerm.trim() ||
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.tag.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchIndustry = !selectedIndustry || c.industry === selectedIndustry;
      const matchLocation = !selectedLocation || c.headquarters.toLowerCase().includes(selectedLocation.toLowerCase());

      return matchSearch && matchIndustry && matchLocation;
    });
  }, [companies, searchTerm, selectedIndustry, selectedLocation]);

  return (
    <div className="py-4">
      <div className="container">
        {/* Header */}
        <div className="mb-4">
          <span className="text-uppercase small fw-bold text-teal">Directory</span>
          <h1 className="fw-bold text-dark fs-3 mb-1">Explore Top Hiring Companies</h1>
          <p className="text-muted small">
            Discover corporate culture, open tech vacancies, and verified employer profiles.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-3 p-md-4 rounded-3 border mb-4 shadow-xs">
          <div className="row g-2 align-items-center">
            <div className="col-lg-5 col-md-4">
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0 text-muted">
                  <i className="bi bi-search text-primary"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 bg-light"
                  placeholder="Search companies by name or specialization..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="col-lg-3 col-md-4">
              <select
                className="form-select bg-light text-secondary"
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
              >
                <option value="">All Industries</option>
                {INDUSTRIES.map(ind => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>
            </div>

            <div className="col-lg-3 col-md-3">
              <select
                className="form-select bg-light text-secondary"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
              >
                <option value="">All Headquarters</option>
                {LOCATIONS.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            <div className="col-lg-1 col-md-1">
              <button
                className="btn btn-outline-secondary w-100"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedIndustry('');
                  setSelectedLocation('');
                }}
                title="Reset filters"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Companies Grid */}
        <div className="row g-4">
          {filteredCompanies.length > 0 ? (
            filteredCompanies.map((comp) => (
              <div key={comp.id} className="col-lg-4 col-md-6">
                <div className="card p-4 border rounded-3 h-100 yjk-card-hover d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div
                        className="rounded-3 text-white d-flex align-items-center justify-content-center fw-bold shadow-sm"
                        style={{ width: '52px', height: '52px', backgroundColor: comp.logoBg || 'var(--yjk-primary)', fontSize: '1.25rem' }}
                      >
                        {comp.logo}
                      </div>
                      {comp.verified ? (
                        <span className="badge bg-success-subtle text-success border border-success-subtle d-flex align-items-center gap-1 small">
                          <i className="bi bi-patch-check-fill"></i> Verified
                        </span>
                      ) : (
                        <span className="badge bg-warning-subtle text-warning-emphasis border small">
                          Verification Pending
                        </span>
                      )}
                    </div>

                    <h5 className="fw-bold text-dark mb-1">
                      <Link to={`/companies/${comp.id}`} className="text-dark text-decoration-none">
                        {comp.name}
                      </Link>
                    </h5>
                    <div className="d-flex align-items-center gap-2 small text-muted mb-2">
                      <div className="d-flex align-items-center gap-1">
                        <i className="bi bi-star-fill text-warning" style={{ fontSize: '0.8rem' }}></i>
                        <span className="fw-bold text-dark">{comp.rating}</span>
                        <span>({comp.reviewCount})</span>
                      </div>
                      <span>&bull;</span>
                      <span className="text-truncate">{comp.industry}</span>
                    </div>

                    <p className="small text-secondary mb-3" style={{ lineHeight: 1.5, minHeight: '42px' }}>
                      {comp.tag}
                    </p>

                    <div className="small text-muted mb-3 d-flex flex-column gap-1">
                      <div><i className="bi bi-geo-alt me-1 text-primary"></i> {comp.headquarters}</div>
                      <div><i className="bi bi-people me-1 text-teal"></i> {comp.size}</div>
                    </div>
                  </div>

                  <div className="pt-3 border-top d-flex justify-content-between align-items-center">
                    <span className="badge bg-teal-subtle text-teal">
                      {comp.openPositionsCount || 2} Open Jobs
                    </span>
                    <Link to={`/companies/${comp.id}`} className="btn btn-yjk-outline-primary btn-sm">
                      View Company &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12">
              <EmptyState
                icon="bi-building"
                title="No companies found"
                message="No employers match your search terms or filter selection. Try clearing your filters."
                actionText="Reset Search"
                onAction={() => {
                  setSearchTerm('');
                  setSelectedIndustry('');
                  setSelectedLocation('');
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
