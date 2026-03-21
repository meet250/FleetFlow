import { pool } from '../db/pool.js';
import { withTransaction } from '../db/transaction.js';

export async function getAllVehicles() {
  const { rows } = await pool.query(
    `SELECT * FROM vehicles ORDER BY created_at DESC`
  );
  return rows;
}

export async function createVehicle({ name, license_plate, max_capacity_kg }) {
  try {
    const { rows } = await pool.query(
      `INSERT INTO vehicles (name, license_plate, max_capacity_kg)
       VALUES ($1,$2,$3)
       RETURNING *`,
      [name, license_plate, max_capacity_kg]
    );

    return rows[0];

  } catch (err) {
    if (err.code === '23505') {
      const error = new Error('License plate already exists');
      error.status = 409;
      throw error;
    }
    throw err;
  }
}

export async function updateVehicle(id, data) {
  // ✅ CHECK FIRST
  const existing = await pool.query(
    `SELECT status FROM vehicles WHERE id=$1`,
    [id]
  );

  if (!existing.rows.length) {
    const err = new Error('Vehicle not found');
    err.status = 404;
    throw err;
  }

  if (existing.rows[0].status === 'retired') {
    const err = new Error('Cannot update retired vehicle');
    err.status = 400;
    throw err;
  }

  // ✅ THEN UPDATE
  const { rows } = await pool.query(
    `UPDATE vehicles
     SET name = COALESCE($1,name),
         max_capacity_kg = COALESCE($2,max_capacity_kg)
     WHERE id = $3
     RETURNING *`,
    [data.name, data.max_capacity_kg, id]
  );

  return rows[0];
}

export async function retireVehicle(id) {
  return withTransaction(async (client) => {
    const { rows } = await client.query(
      `SELECT status FROM vehicles WHERE id=$1`,
      [id]
    );

    if (!rows.length) {
      const err = new Error('Vehicle not found');
      err.status = 404;
      throw err;
    }

    if (rows[0].status === 'retired') {
      const err = new Error('Vehicle already retired');
      err.status = 400;
      throw err;
    }

    const result = await client.query(
      `UPDATE vehicles
       SET status='retired'
       WHERE id=$1
       RETURNING *`,
      [id]
    );

    return result.rows[0];
  });
}