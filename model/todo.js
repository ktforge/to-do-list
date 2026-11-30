// shared connection pool from database.js
const pool = require('./database');

// adds one to-do and returns the new row
const create = (description) =>
  pool.query('INSERT INTO todo (description) VALUES ($1) RETURNING *', [
    description,
  ]);

// gets every to-do in the table
const get = () => pool.query('SELECT * FROM todo');

// deletes the to-do with the matching id
const remove = (id) => pool.query('DELETE FROM todo WHERE todo_id = $1', [id]);

module.exports = { create, get, remove };
