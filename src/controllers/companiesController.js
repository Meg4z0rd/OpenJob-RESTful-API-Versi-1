const CompaniesService = require('../services/companiesService');

const CompaniesController = {
  async create(req, res, next) {
    try {
      const companyId = await CompaniesService.addCompany(req.body);

      return res.status(201).json({
        status: 'success',
        message: 'Company created successfully',
        data: { id: companyId },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getAll(req, res, next) {
    try {
      const companies = await CompaniesService.getCompanies();

      return res.status(200).json({
        status: 'success',
        data: { companies },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const company = await CompaniesService.getCompanyById(id);

      return res.status(200).json({
        status: 'success',
        data: company,
      });
    } catch (error) {
      return next(error);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      await CompaniesService.updateCompany(id, req.body);

      return res.status(200).json({
        status: 'success',
        message: 'Company updated successfully',
      });
    } catch (error) {
      return next(error);
    }
  },

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      await CompaniesService.deleteCompany(id);

      return res.status(200).json({
        status: 'success',
        message: 'Company deleted successfully',
      });
    } catch (error) {
      return next(error);
    }
  },
};

module.exports = CompaniesController;
