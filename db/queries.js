const pool = require('./pool.js');

async function getAllCategories() {
    const { rows } = await pool.query('SELECT * FROM categories');
    return rows;
}

async function getCategoryFromId(categoryId) {
    const { rows }  = await pool.query('SELECT * FROM categories WHERE id = ($1)', [categoryId]);
    return rows[0];
}

async function getGroceries(categoryId) {
    const { rows } = await pool.query('SELECT * FROM groceries WHERE category_id = ($1)', [categoryId]);
    return rows;
}

async function addGrocery(grocery) {
    const { name, price, quantity, categoryId } = grocery;

    const { rows } = await pool.query(
        `INSERT INTO groceries (name, price, quantity, category_id)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [name, price, quantity, categoryId]
    );

    return rows[0];
}

async function deleteCategory(categoryId) {
    await pool.query("DELETE FROM categories WHERE id = ($1)", [categoryId]);
}

async function deleteGrocery(groceryId) {
    await pool.query("DELETE FROM groceries WHERE id = ($1)", [groceryId]);
}

module.exports = {
    getAllCategories,
    getCategoryFromId,
    getGroceries,
    addGrocery,
    deleteCategory,
    deleteGrocery,
}
