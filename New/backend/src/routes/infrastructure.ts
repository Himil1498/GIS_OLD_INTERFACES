import { Router, Response } from 'express';
import pool from '../config/database';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// Get all infrastructure for current user
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(
      `SELECT id, name, type, status,
              ST_Y(location) as latitude,
              ST_X(location) as longitude,
              signal_strength, coverage_radius, installed_date, last_maintenance,
              equipment, custom_attributes, priority, owner, assigned_to,
              cost, vendor, model, serial_number, tags,
              created_at, updated_at
       FROM infrastructure
       WHERE created_by = $1
       ORDER BY created_at DESC`,
      [req.user!.id]
    );

    res.json(result.rows);
  } catch (error) {
    console.error('Infrastructure fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch infrastructure' });
  }
});

// Create infrastructure
router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const {
      name, type, status, latitude, longitude, signal_strength,
      coverage_radius, installed_date, equipment, priority
    } = req.body;

    if (!name || !type || !latitude || !longitude) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      `INSERT INTO infrastructure
       (name, type, status, location, signal_strength, coverage_radius,
        installed_date, equipment, priority, created_by)
       VALUES ($1, $2, $3, ST_SetSRID(ST_MakePoint($4, $5), 4326), $6, $7, $8, $9, $10, $11)
       RETURNING id, name, type, status,
                 ST_Y(location) as latitude,
                 ST_X(location) as longitude,
                 signal_strength, coverage_radius, created_at`,
      [
        name, type, status || 'active', longitude, latitude,
        signal_strength, coverage_radius, installed_date,
        JSON.stringify(equipment || []), priority || 'medium', req.user!.id
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Infrastructure create error:', error);
    res.status(500).json({ error: 'Failed to create infrastructure' });
  }
});

// Update infrastructure
router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, type, status, latitude, longitude, signal_strength } = req.body;

    // Verify ownership
    const existing = await pool.query(
      'SELECT id FROM infrastructure WHERE id = $1 AND created_by = $2',
      [id, req.user!.id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Infrastructure not found or access denied' });
    }

    const result = await pool.query(
      `UPDATE infrastructure
       SET name = COALESCE($1, name),
           type = COALESCE($2, type),
           status = COALESCE($3, status),
           location = CASE
             WHEN $4 IS NOT NULL AND $5 IS NOT NULL
             THEN ST_SetSRID(ST_MakePoint($5, $4), 4326)
             ELSE location
           END,
           signal_strength = COALESCE($6, signal_strength),
           updated_at = CURRENT_TIMESTAMP,
           updated_by = $7
       WHERE id = $8
       RETURNING id, name, type, status,
                 ST_Y(location) as latitude,
                 ST_X(location) as longitude,
                 signal_strength, updated_at`,
      [name, type, status, latitude, longitude, signal_strength, req.user!.id, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Infrastructure update error:', error);
    res.status(500).json({ error: 'Failed to update infrastructure' });
  }
});

// Delete infrastructure
router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM infrastructure WHERE id = $1 AND created_by = $2 RETURNING id',
      [id, req.user!.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Infrastructure not found or access denied' });
    }

    res.json({ message: 'Infrastructure deleted successfully' });
  } catch (error) {
    console.error('Infrastructure delete error:', error);
    res.status(500).json({ error: 'Failed to delete infrastructure' });
  }
});

export default router;