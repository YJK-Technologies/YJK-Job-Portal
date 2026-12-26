import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useJobs } from '../../context/JobContext.jsx';
import { JobCard } from '../../components/jobs/JobCard.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export const CompanyDetailsPage = () => {
  const { id } = useParams();
  const { companies, jobs } = useJobs();
  const [jobSearch, setJobSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');

  const company = companies.find(c => c.id === id);

  if (!company) {
    return (
      <div className="container py-5 text-center">
        <i className="bi bi-building-slash text-warning display-3"></i>
        <h3 className="fw-bold text-dark mt-3">Company Not Found</h3>
        <p className="text-muted">The requested organization profile does not exist.</p>
        <Link to="/companies" className="btn btn-yjk-primary mt-2">
          Browse All Companies
        </Link>
      </div>
    );
  }

  const companyJobs = useMemo(() => {
    return jobs.filter(j => {
      const matchCompany = j.companyId === company.id || j.companyName === company.name;
      const matchStatus = j.status === 'Active';
      const matchSearch = !jobSearch.trim() ||
        j.title.toLowerCase().includes(jobSearch.toLowerCase()) ||
        j.skills?.some(s => s.toLowerCase().includes(jobSearch.toLowerCase()));
      const matchDept = !departmentFilter || j.department === departmentFilter;

      return matchCompany && matchStatus && matchSearch && matchDept;
    });
  }, [jobs, company, jobSearch, departmentFilter]);

  const departments = Array.from(new Set(jobs.filter(j => j.companyId === company.id).map(j => j.department).filter(Boolean)));

  return (
    <div className="py-4">
      <div className="container">
        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="mb-3">
          <ol className="breadcrumb small text-muted">
            <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
            <li className="breadcrumb-item"><Link to="/companies" className="text-decoration-none">Companies</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{company.name}</li>
          </ol>
        </nav>

        {/* Company Header Banner */}
        <div className="bg-white p-4 rounded-3 border mb-4 shadow-xs">
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
            <div className="d-flex gap-3 align-items-start">
              <div
                className="rounded-3 text-white d-flex align-items-center justify-content-center fw-bold flex-shrink-0 shadow-sm"
                style={{ width: '68px', height: '68px', backgroundColor: company.logoBg || 'var(--yjk-primary)', fontSize: '1.6rem' }}
              >
                {company.logo}
              </div>
              <div>
                <div className="d-flex align-items-center gap-2 flex-wrap mb-1">
                  <h1 className="fw-bold text-dark fs-3 mb-0">{company.name}</h1>
                  {company.verified ? (
                    <span className="badge bg-success-subtle text-success border border-success-subtle small d-flex align-items-center gap-1">
                      <i className="bi bi-patch-check-fill"></i> Verified Enterprise
                    </span>
                  ) : (
                    <span className="badge bg-warning-subtle text-warning-emphasis border small">
                      Pending Verification
                    </span>
                  )}
                </div>
                <p className="text-muted small mb-2">{company.tag}</p>
                <div className="d-flex align-items-center gap-3 text-secondary small flex-wrap">
                  <span><i className="bi bi-geo-alt me-1 text-primary"></i> {company.headquarters}</span>
                  <span><i className="bi bi-people me-1 text-teal"></i> {company.size}</span>
                  <span><i className="bi bi-calendar3 me-1"></i> Founded {company.foundedYear || 2018}</span>
                  <span>
                    <i className="bi bi-star-fill text-warning me-1"></i>
                    <strong>{company.rating}</strong> ({company.reviewCount} employee ratings)
                  </span>
                </div>
              </div>
            </div>

            <div>
              <a
                href={company.website}
                target="_blank"
                rel="noreferrer"
                className="btn btn-yjk-outline-primary btn-sm d-flex align-items-center gap-1"
              >
                <i className="bi bi-box-arrow-up-right"></i> Visit Website
              </a>
            </div>
          </div>
        </div>

        {/* Two Columns: Left About & Culture, Right Open Positions */}
        <div className="row g-4">
          <div className="col-lg-4">
            {/* About Card */}
            <div className="bg-white p-4 rounded-3 border mb-4">
              <h5 className="fw-bold text-dark mb-3">About {company.name}</h5>
              <p className="text-secondary small" style={{ lineHeight: 1.7 }}>
                {company.description}
              </p>
              <div className="border-top pt-3 small text-secondary">
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Industry:</span>
                  <strong className="text-dark">{company.industry}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Headquarters:</span>
                  <strong className="text-dark">{company.headquarters}</strong>
                </div>
                <div className="d-flex justify-content-between">
                  <span className="text-muted">Open Roles:</span>
                  <strong className="text-teal">{companyJobs.length} active positions</strong>
                </div>
              </div>
            </div>

            {/* Perks & Benefits Card */}
            {company.perks && company.perks.length > 0 && (
              <div className="bg-white p-4 rounded-3 border mb-4">
                <h6 className="fw-bold text-dark mb-3">Why Work at {company.name}</h6>
                <div className="d-flex flex-column gap-2">
                  {company.perks.map((perk, i) => (
                    <div key={i} className="d-flex align-items-center gap-2 small text-secondary">
                      <i className="bi bi-check-circle-fill text-teal"></i>
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Open Jobs Column */}
          <div className="col-lg-8">
            <div className="bg-white p-4 rounded-3 border mb-4">
              <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
                <div>
                  <h5 className="fw-bold text-dark mb-0">Open Positions ({companyJobs.length})</h5>
                  <span className="small text-muted">Currently active listings at {company.name}</span>
                </div>

                <div className="d-flex gap-2 flex-wrap">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    style={{ width: '200px' }}
                    placeholder="Search roles..."
                    value={jobSearch}
                    onChange={(e) => setJobSearch(e.target.value)}
                  />

                  {departments.length > 0 && (
                    <select
                      className="form-select form-select-sm"
                      style={{ width: 'auto' }}
                      value={departmentFilter}
                      onChange={(e) => setDepartmentFilter(e.target.value)}
                    >
                      <option value="">All Departments</option>
                      {departments.map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              {companyJobs.length > 0 ? (
                <div>
                  {companyJobs.map(job => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon="bi-briefcase"
                  title="No active roles found"
                  message={`There are no current open positions matching "${jobSearch}" at ${company.name}.`}
                  actionText="Clear Search"
                  onAction={() => {
                    setJobSearch('');
                    setDepartmentFilter('');
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
