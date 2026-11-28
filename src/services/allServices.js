export const companyService = {
  async getCompanies() {
    return [];
  },
  async getCompanyById(id) {
    return null;
  }
};

export const applicationService = {
  async getApplications() {
    return [];
  },
  async updateStatus(appId, status) {
    return { success: true };
  }
};

export const profileService = {
  async getProfile(userId) {
    return null;
  },
  async updateProfile(userId, profile) {
    return { success: true, profile };
  }
};

export const recruiterService = {
  async getRecruiterMetrics() {
    return {};
  }
};

export const adminService = {
  async getPlatformMetrics() {
    return {};
  }
};

export const notificationService = {
  async getNotifications() {
    return [];
  }
};
