const { body, validationResult } = require('express-validator');
const db = require('../db/queries');

const emptyErr = "must not be empty";
const alphaErr = "cannot contain special characters";
const numericErr = "must be a number"

const validateGrocery = [
  body("name")
    .trim()
    .notEmpty().withMessage(`Name ${emptyErr}`)
    .isAlpha().withMessage(`Name ${alphaErr}`),
  body("price")
    .optional()
    .trim()
    .isNumeric().withMessage(`Price ${numericErr}`),
  body("quantity")
    .optional()
    .trim(),
]

async function getCategories(req, res) {
    const categories = await db.getAllCategories();
    res.render('categories', { 
        title: "Categories",
        categories: categories
    })
}

async function getGroceries(req, res) {
    const { categoryId } = req.params;

    const category = await db.getCategoryFromId(categoryId);

    const groceries = await db.getGroceries(categoryId);

    res.render('groceries', {
        title: "Groceries",
        category: category,
        categoryId: categoryId,
        groceries: groceries
    });
}

const createGrocery = [
    validateGrocery,
    async (req, res) => {
        const errors = validationResult(req);
        const { categoryId } = req.params;

        // Fetch category and groceries for the template
        const category = await db.getCategoryFromId(categoryId);
        const groceries = await db.getGroceries(categoryId);

        if (!errors.isEmpty()) {
            return res.render('groceries', {
                title: "Groceries",
                category,
                categoryId,
                groceries,
                errors: errors.array()
            });
        }
        req.body.categoryId = categoryId;
        db.addGrocery(req.body);
        res.redirect('/categories/' + categoryId);
    }
];

async function deleteCategory(req, res) {
    const { categoryId } = req.params
    await db.deleteCategory(categoryId);
    res.redirect('/categories');
}

async function deleteGrocery(req, res) {
    const { groceryId, categoryId } = req.params;
    await db.deleteGrocery(groceryId);
    res.redirect('/categories/' + categoryId);
}


module.exports = {
    getCategories,
    getGroceries,
    createGrocery,
    deleteCategory,
    deleteGrocery,
}
