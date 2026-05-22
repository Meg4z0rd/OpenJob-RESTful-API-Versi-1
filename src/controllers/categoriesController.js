const CategoriesService = require('../services/categoriesService');

const CategoriesController = {
  async create(req, res, next) {
    try {
      const categoryId = await CategoriesService.addCategory(req.body);

      return res.status(201).json({
        status: 'success',
        message: 'Category created successfully',
        data: { id: categoryId },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getAll(req, res, next) {
    try {
      const categories = await CategoriesService.getCategories();

      return res.status(200).json({
        status: 'success',
        data: { categories },
      });
    } catch (error) {
      return next(error);
    }
  },

  async getById(req, res, next) {
    try {
      const { id } = req.params;
      const category = await CategoriesService.getCategoryById(id);

      return res.status(200).json({
        status: 'success',
        data: category,
      });
    } catch (error) {
      return next(error);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      await CategoriesService.updateCategory(id, req.body);

      return res.status(200).json({
        status: 'success',
        message: 'Category updated successfully',
      });
    } catch (error) {
      return next(error);
    }
  },

  async delete(req, res, next) {
    try {
      const { id } = req.params;
      await CategoriesService.deleteCategory(id);

      return res.status(200).json({
        status: 'success',
        message: 'Category deleted successfully',
      });
    } catch (error) {
      return next(error);
    }
  },
};

module.exports = CategoriesController;
