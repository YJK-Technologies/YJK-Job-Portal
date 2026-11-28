import React from 'react';
import {
  INDUSTRIES,
  DEPARTMENTS,
  WORK_MODES,
  JOB_TYPES,
  EXPERIENCE_RANGES,
  SALARY_RANGES,
  EDUCATION_LEVELS
} from '../../data/categoriesSkillsData.js';

export const JobFilterSidebar = ({
  filters,
  onFilterChange,
  onClearFilters,
  totalResults = 0
}) => {
  return (
    <div className="bg-white p-3 p-md-4 rounded-3 border shadow-xs">
      <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
        <h6 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2">
          <i className="bi bi-funnel-fill text-primary"></i>
          <span>Filter Jobs</span>
        </h6>
        <button
          onClick={onClearFilters}
          className="btn btn-link text-danger p-0 small text-decoration-none fw-semibold"
          style={{ fontSize: '0.8rem' }}
        >
          Reset All
        </button>
      </div>

      {/* Fresher Quick Toggle */}
      <div className="form-check form-switch mb-3 p-2 bg-light rounded-2 border">
        <input
          className="form-check-input ms-0 me-2"
          type="checkbox"
          role="switch"
          id="fresherToggle"
          checked={filters.isFresher}
          onChange={(e) => onFilterChange('isFresher', e.target.checked)}
        />
        <label className="form-check-label small fw-semibold text-dark cursor-pointer" htmlFor="fresherToggle">
          Fresher / Entry Level Only
        </label>
      </div>

      {/* Work Mode */}
      <div className="mb-4">
        <label className="form-label fw-bold small text-dark mb-2">Work Mode</label>
        {WORK_MODES.map((mode) => (
          <div key={mode} className="form-check mb-1">
            <input
              className="form-check-input"
              type="checkbox"
              id={`mode-${mode}`}
              checked={filters.workModes.includes(mode)}
              onChange={(e) => {
                const current = filters.workModes;
                const updated = e.target.checked
                  ? [...current, mode]
                  : current.filter((m) => m !== mode);
                onFilterChange('workModes', updated);
              }}
            />
            <label className="form-check-label small text-secondary" htmlFor={`mode-${mode}`}>
              {mode}
            </label>
          </div>
        ))}
      </div>

      {/* Experience Range */}
      <div className="mb-4">
        <label className="form-label fw-bold small text-dark mb-2">Experience</label>
        {EXPERIENCE_RANGES.map((range, idx) => (
          <div key={idx} className="form-check mb-1">
            <input
              className="form-check-input"
              type="radio"
              name="experienceRange"
              id={`exp-${idx}`}
              checked={filters.experienceIndex === idx}
              onChange={() => onFilterChange('experienceIndex', idx)}
            />
            <label className="form-check-label small text-secondary" htmlFor={`exp-${idx}`}>
              {range.label}
            </label>
          </div>
        ))}
      </div>

      {/* Salary Range */}
      <div className="mb-4">
        <label className="form-label fw-bold small text-dark mb-2">Minimum Salary</label>
        <select
          className="form-select form-select-sm"
          value={filters.salaryIndex}
          onChange={(e) => onFilterChange('salaryIndex', Number(e.target.value))}
        >
          {SALARY_RANGES.map((s, idx) => (
            <option key={idx} value={idx}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* Job Type */}
      <div className="mb-4">
        <label className="form-label fw-bold small text-dark mb-2">Employment Type</label>
        {JOB_TYPES.map((type) => (
          <div key={type} className="form-check mb-1">
            <input
              className="form-check-input"
              type="checkbox"
              id={`type-${type}`}
              checked={filters.jobTypes.includes(type)}
              onChange={(e) => {
                const current = filters.jobTypes;
                const updated = e.target.checked
                  ? [...current, type]
                  : current.filter((t) => t !== type);
                onFilterChange('jobTypes', updated);
              }}
            />
            <label className="form-check-label small text-secondary" htmlFor={`type-${type}`}>
              {type}
            </label>
          </div>
        ))}
      </div>

      {/* Industry */}
      <div className="mb-4">
        <label className="form-label fw-bold small text-dark mb-2">Industry</label>
        <select
          className="form-select form-select-sm"
          value={filters.industry}
          onChange={(e) => onFilterChange('industry', e.target.value)}
        >
          <option value="">All Industries</option>
          {INDUSTRIES.map((ind) => (
            <option key={ind} value={ind}>
              {ind}
            </option>
          ))}
        </select>
      </div>

      {/* Department */}
      <div className="mb-4">
        <label className="form-label fw-bold small text-dark mb-2">Department</label>
        <select
          className="form-select form-select-sm"
          value={filters.department}
          onChange={(e) => onFilterChange('department', e.target.value)}
        >
          <option value="">All Departments</option>
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {/* Education */}
      <div className="mb-4">
        <label className="form-label fw-bold small text-dark mb-2">Education Requirement</label>
        <select
          className="form-select form-select-sm"
          value={filters.education}
          onChange={(e) => onFilterChange('education', e.target.value)}
        >
          {EDUCATION_LEVELS.map((edu) => (
            <option key={edu} value={edu === 'Any Education' ? '' : edu}>
              {edu}
            </option>
          ))}
        </select>
      </div>

      {/* Date Posted */}
      <div className="mb-3">
        <label className="form-label fw-bold small text-dark mb-2">Date Posted</label>
        <select
          className="form-select form-select-sm"
          value={filters.datePosted}
          onChange={(e) => onFilterChange('datePosted', e.target.value)}
        >
          <option value="all">Anytime</option>
          <option value="1">Past 24 Hours</option>
          <option value="7">Past Week</option>
          <option value="30">Past Month</option>
        </select>
      </div>

      {/* Apply Reset Button */}
      <div className="pt-2 border-top">
        <button
          onClick={onClearFilters}
          className="btn btn-outline-secondary btn-sm w-100"
        >
          <i className="bi bi-x-circle me-1"></i> Clear Filters
        </button>
      </div>
    </div>
  );
};
