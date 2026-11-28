import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useJobs } from '../../context/JobContext.jsx';
import { JobCard } from '../../components/jobs/JobCard.jsx';
import { EmptyState } from '../../components/common/EmptyState.jsx';

export const SavedJobsPage = () => {
  const { jobs, savedJobIds } = useJobs();
  const [searchTerm, setSearchTerm] = useState('');

  const savedJobs = jobs.filter(j => savedJobIds.includes(j.id));

  const filtered = savedJobs.filter(j =>
    !searchTerm.trim() ||
    j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    j.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    j.skills?.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="saved-jobs-page py-2">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h3 className="fw-bold text-dark mb-1">Saved Job Bookmarks ({savedJobs.length})</h3>
          <p className="text-muted small mb-0">Track and review positions you have saved for later consideration</p>
        </div>
        <Link to="/jobs" className="btn btn-yjk-primary btn-sm">
          <i className="bi bi-search me-1"></i> Browse More Roles
        </Link>
      </div>

      {savedJobs.length > 0 && (
        <div className="bg-white p-3 rounded-3 border mb-4">
          <div className="input-group">
            <span className="input-group-text bg-light border-end-0 text-muted">
              <i className="bi bi-search text-primary"></i>
            </span>
            <input
              type="text"
              className="form-control border-start-0 bg-light"
              placeholder="Search through saved jobs by title, skill, or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      )}

      {filtered.length > 0 ? (
        <div>
          {filtered.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon="bi-bookmark-heart"
          title="No saved jobs found"
          message={savedJobs.length === 0
            ? "You haven't bookmarked any jobs yet. When exploring job listings, click the bookmark icon to save roles."
            : `No saved jobs match "${searchTerm}".`
          }
          actionText="Explore All Jobs"
          onAction={() => window.location.href = '/jobs'}
        />
      )}
    </div>
  );
};
