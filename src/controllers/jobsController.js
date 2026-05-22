const JobsService = require('../services/jobsService');

const JobsController = {
  async create(req, res, next) {
    try {
      const jobId = await JobsService.addJob(req.body);

      return res.status(201).json({
        status: 'success',
        message: 'Job created successfully',
        data: { id: jobId },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getAll(req, res, next) {
    try {
      const { title } = req.query;
      const companyName = req.query['company-name'];

      const jobs = await JobsService.getJobs({ title, companyName });

      return res.status(200).json({
        status: 'success',
        data: { jobs },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const job = await JobsService.getJobById(id);

      return res.status(200).json({
        status: 'success',
        data: job,
      });
    } catch (error) {
      return next(error);
    }
  },

  async getByCompany(req, res, next) {
    try {
      const { companyId } = req.params;
      const jobs = await JobsService.getJobsByCompany(companyId);

      return res.status(200).json({
        status: 'success',
        data: { jobs },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getByCategory(req, res, next) {
    try {
      const { categoryId } = req.params;
      const jobs = await JobsService.getJobsByCategory(categoryId);

      return res.status(200).json({
        status: 'success',
        data: { jobs },
      });
    } catch (error) {
      return next(error);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      await JobsService.updateJob(id, req.body);

      return res.status(200).json({
        status: 'success',
        message: 'Job updated successfully',
      });
    } catch (error) {
      return next(error);
    }
  },

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      await JobsService.deleteJob(id);

      return res.status(200).json({
        status: 'success',
        message: 'Job deleted successfully',
      });
    } catch (error) {
      return next(error);
    }
  },
};

module.exports = JobsController;
