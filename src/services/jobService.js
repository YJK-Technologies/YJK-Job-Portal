import { API_CONFIG } from './apiConfig.js';
import { INITIAL_JOBS } from '../data/jobsData.js';

export const jobService = {
  async getJobs(filters = {}) {
    // Abstraction for future REST endpoint
    return INITIAL_JOBS;
  },

  async getJobById(id) {
    return INITIAL_JOBS.find(j => j.id === id) || null;
  },

  async createJob(jobData) {
    return { success: true, data: jobData };
  },

  async updateJob(id, jobData) {
    return { success: true, data: { id, ...jobData } };
  },

  async deleteJob(id) {
    return { success: true, id };
  }
};
