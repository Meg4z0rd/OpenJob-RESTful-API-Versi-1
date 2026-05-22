const ApplicationsService = require('../services/applicationsService');

const ApplicationsController = {
  async create(req, res, next) {
    try {
      const user_id = req.userId;
      const { job_id, cover_letter } = req.body;

      const applicationId = await ApplicationsService.addApplication({ user_id, job_id, cover_letter });

      return res.status(201).json({
        status: 'success',
        message: 'Application submitted successfully',
        data: { id: applicationId },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getAll(req, res, next) {
    try {
      const applications = await ApplicationsService.getApplications();

      return res.status(200).json({
        status: 'success',
        data: { applications },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const application = await ApplicationsService.getApplicationById(id);

      return res.status(200).json({
        status: 'success',
        data: application,
      });
    } catch (error) {
      return next(error);
    }
  },

  async getByUser(req, res, next) {
    try {
      const { userId } = req.params;
      const applications = await ApplicationsService.getApplicationsByUser(userId);

      return res.status(200).json({
        status: 'success',
        data: { applications },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getByJob(req, res, next) {
    try {
      const { jobId } = req.params;
      const applications = await ApplicationsService.getApplicationsByJob(jobId);

      return res.status(200).json({
        status: 'success',
        data: { applications },
      });
    } catch (error) {
      return next(error);
    }
  },

  async updateStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      await ApplicationsService.updateApplicationStatus(id, status);

      return res.status(200).json({
        status: 'success',
        message: 'Application status updated',
      });
    } catch (error) {
      return next(error);
    }
  },

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      await ApplicationsService.deleteApplication(id);

      return res.status(200).json({
        status: 'success',
        message: 'Application deleted successfully',
      });
    } catch (error) {
      return next(error);
    }
  },
};

module.exports = ApplicationsController;
