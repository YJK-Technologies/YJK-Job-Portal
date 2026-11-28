import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useJobs } from '../../context/JobContext.jsx';
import { JobCard } from '../../components/jobs/JobCard.jsx';
import { JobFilterSidebar } from '../../components/jobs/JobFilterSidebar.jsx';
import { Pagination } from '../../components/common/Pagination.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';
import { paginate } from '../../utils/helpers.js';
import { EXPERIENCE_RANGES, SALARY_RANGES, LOCATIONS } from '../../data/categoriesSkillsData.js';

export const FindJobsPage = () => {
  const { jobs } = useJobs();
  const [searchParams, setSearchParams] = useSearchParams();

  // Search Bar state
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');

  // Filter state
  const [filters, setFilters] = useState({
    workModes: searchParams.get('workMode') ? [searchParams.get('workMode')] : [],
    jobTypes: [],
    experienceIndex: 0,
    salaryIndex: 0,
    industry: '',
    department: '',
    education: '',
    datePosted: 'all',
    isFresher: searchParams.get('fresher') === 'true'
  });

  const [sortBy, setSortBy] = useState('newest'); // 'relevance' | 'newest' | 'salary-high' | 'salary-low'
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // Sync when searchParams change
  useEffect(() => {
    if (searchParams.get('keyword')) setKeyword(searchParams.get('keyword'));
    if (searchParams.get('location')) setLocation(searchParams.get('location'));
    if (searchParams.get('fresher') === 'true') {
      setFilters(prev => ({ ...prev, isFresher: true }));
    }
  }, [searchParams]);

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setKeyword('');
    setLocation('');
    setFilters({
      workModes: [],
      jobTypes: [],
      experienceIndex: 0,
      salaryIndex: 0,
      industry: '',
      department: '',
      education: '',
      datePosted: 'all',
      isFresher: false
    });
    setSearchParams({});
    setCurrentPage(1);
  };

  // Filter logic
  const filteredJobs = useMemo(() => {
    let result = jobs.filter(j => j.status === 'Active');

    // Keyword filter (title, skills, company, description)
    if (keyword.trim()) {
      const q = keyword.toLowerCase();
      result = result.filter(j =>
        j.title.toLowerCase().includes(q) ||
        j.companyName.toLowerCase().includes(q) ||
        j.department?.toLowerCase().includes(q) ||
        j.skills?.some(s => s.toLowerCase().includes(q))
      );
    }

    // Location filter
    if (location.trim()) {
      const loc = location.toLowerCase();
      result = result.filter(j => j.location.toLowerCase().includes(loc));
    }

    // Fresher toggle
    if (filters.isFresher) {
      result = result.filter(j => j.isFresher || j.minExperience === 0);
    }

    // Work Mode
    if (filters.workModes.length > 0) {
      result = result.filter(j => filters.workModes.includes(j.workMode));
    }

    // Job Type
    if (filters.jobTypes.length > 0) {
      result = result.filter(j => filters.jobTypes.includes(j.jobType));
    }

    // Experience Range
    if (filters.experienceIndex > 0) {
      const selectedRange = EXPERIENCE_RANGES[filters.experienceIndex];
      result = result.filter(j => {
        return j.minExperience <= selectedRange.max && j.maxExperience >= selectedRange.min;
      });
    }

    // Salary Range
    if (filters.salaryIndex > 0) {
      const selectedSalary = SALARY_RANGES[filters.salaryIndex];
      result = result.filter(j => j.maxSalary >= selectedSalary.min);
    }

    // Industry
    if (filters.industry) {
      result = result.filter(j => j.industry === filters.industry);
    }

    // Department
    if (filters.department) {
      result = result.filter(j => j.department === filters.department);
    }

    // Education
    if (filters.education) {
      result = result.filter(j => j.education === filters.education);
    }

    // Date Posted
    if (filters.datePosted !== 'all') {
      const days = parseInt(filters.datePosted, 10);
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - days);
      result = result.filter(j => new Date(j.postedDate) >= cutoff);
    }

    // Sorting
    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime());
    } else if (sortBy === 'salary-high') {
      result.sort((a, b) => (b.maxSalary || 0) - (a.maxSalary || 0));
    } else if (sortBy === 'salary-low') {
      result.sort((a, b) => (a.minSalary || 0) - (b.minSalary || 0));
    } else if (sortBy === 'relevance') {
      result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [jobs, keyword, location, filters, sortBy]);

  // Paginated slice
  const paginationData = paginate(filteredJobs, currentPage, 8);

  return (
    <div className="py-4">
      <div className="container">
        {/* Top Search Controls */}
        <div className="bg-white p-3 p-md-4 rounded-3 border mb-4 shadow-xs">
          <div className="row g-2 align-items-center">
            <div className="col-lg-6 col-md-5">
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0 text-muted">
                  <i className="bi bi-search text-primary"></i>
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 bg-light"
                  placeholder="Search by job title, skill, or keyword..."
                  value={keyword}
                  onChange={(e) => {
                    setKeyword(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>
            </div>

            <div className="col-lg-4 col-md-4">
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0 text-muted">
                  <i className="bi bi-geo-alt text-secondary"></i>
                </span>
                <select
                  className="form-select border-start-0 bg-light text-secondary"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="">All Locations</option>
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="col-lg-2 col-md-3">
              <button
                className="btn btn-yjk-primary w-100"
                onClick={() => setCurrentPage(1)}
              >
                Find Jobs
              </button>
            </div>
          </div>
        </div>

        {/* Results Header Bar */}
        <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
          <div>
            <h5 className="fw-bold text-dark mb-0">
              {filteredJobs.length} {filteredJobs.length === 1 ? 'Job' : 'Jobs'} Found
            </h5>
            <span className="text-muted small">
              Verified opportunities updated daily
            </span>
          </div>

          <div className="d-flex align-items-center gap-2">
            {/* Mobile Filter Button */}
            <button
              className="btn btn-outline-secondary btn-sm d-lg-none d-flex align-items-center gap-1"
              onClick={() => setShowMobileFilter(true)}
            >
              <i className="bi bi-funnel"></i>
              <span>Filters ({filters.workModes.length + (filters.industry ? 1 : 0) + (filters.isFresher ? 1 : 0)})</span>
            </button>

            {/* Sort Dropdown */}
            <div className="d-flex align-items-center gap-2">
              <span className="small text-muted d-none d-sm-inline">Sort by:</span>
              <select
                className="form-select form-select-sm"
                style={{ width: 'auto' }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="relevance">Relevance & Featured</option>
                <option value="salary-high">Salary: High to Low</option>
                <option value="salary-low">Salary: Low to High</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Grid: Sidebar + Job Cards */}
        <div className="row g-4">
          {/* Desktop Filter Sidebar */}
          <div className="col-lg-4 col-xl-3 d-none d-lg-block">
            <JobFilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              totalResults={filteredJobs.length}
            />
          </div>

          {/* Job Listings Column */}
          <div className="col-lg-8 col-xl-9">
            {paginationData.items.length > 0 ? (
              <>
                {paginationData.items.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}

                <Pagination
                  currentPage={paginationData.currentPage}
                  totalPages={paginationData.totalPages}
                  totalItems={paginationData.totalItems}
                  startIndex={paginationData.startIndex}
                  endIndex={paginationData.endIndex}
                  onPageChange={(p) => {
                    setCurrentPage(p);
                    window.scrollTo({ top: 120, behavior: 'smooth' });
                  }}
                />
              </>
            ) : (
              <EmptyState
                icon="bi-search"
                title="No matching job listings found"
                message="Try adjusting your keyword, expanding location boundaries, or resetting filter constraints to see more opportunities."
                actionText="Reset All Filters"
                onAction={handleClearFilters}
              />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Offcanvas Filter Drawer */}
      {showMobileFilter && (
        <>
          <div
            className="offcanvas offcanvas-start show d-block"
            tabIndex="-1"
            style={{ width: '310px', zIndex: 1060 }}
          >
            <div className="offcanvas-header border-bottom">
              <h5 className="offcanvas-title fw-bold text-dark fs-6">Filter Jobs</h5>
              <button
                type="button"
                className="btn-close"
                onClick={() => setShowMobileFilter(false)}
                aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body p-0">
              <JobFilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
                totalResults={filteredJobs.length}
              />
            </div>
            <div className="p-3 border-top bg-light">
              <button
                className="btn btn-yjk-primary btn-sm w-100"
                onClick={() => setShowMobileFilter(false)}
              >
                Apply & Close
              </button>
            </div>
          </div>
          <div
            className="offcanvas-backdrop fade show"
            style={{ zIndex: 1055 }}
            onClick={() => setShowMobileFilter(false)}
          ></div>
        </>
      )}
    </div>
  );
};
