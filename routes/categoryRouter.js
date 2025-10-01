const { Router } = require('express');
const categoryController = require('../controllers/categoryController');
const categoryRouter = Router();

categoryRouter.get('/', categoryController.getCategories);

categoryRouter.get('/:categoryId', categoryController.getGroceries);

categoryRouter.post('/:categoryId/new', categoryController.createGrocery);

categoryRouter.post('/:categoryId/delete', categoryController.deleteCategory);

categoryRouter.post('/:categoryId/groceries/:groceryId/delete', categoryController.deleteGrocery);

module.exports = categoryRouter;
