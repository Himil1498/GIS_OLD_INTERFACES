import { Router, Response } from 'express';
import pool from '../config/database';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// Get all tool data for current user
router.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { type } = req.query;

    let query = 'SELECT * FROM tool_data WHERE created_by = $1';
    const params: any[] = [req.user!.id];

    if (type) {
      query += ' AND type = $2';
      params.push(type);
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Tool data fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch tool data' });
  }
});

// Create tool data
router.post('/', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id, name, type, data, metadata } = req.body;

    if (!id || !name || !type || !data) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      `INSERT INTO tool_data (id, name, type, data, metadata, created_by)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [id, name, type, JSON.stringify(data), JSON.stringify(metadata || {}), req.user!.id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Tool data create error:', error);
    res.status(500).json({ error: 'Failed to create tool data' });
  }
});

// Update tool data
router.put('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { name, data, metadata } = req.body;

    // Verify ownership
    const existing = await pool.query(
      'SELECT id FROM tool_data WHERE id = $1 AND created_by = $2',
      [id, req.user!.id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Tool data not found or access denied' });
    }

    const result = await pool.query(
      `UPDATE tool_data
       SET name = COALESCE($1, name),
           data = COALESCE($2, data),
           metadata = COALESCE($3, metadata),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $4
       RETURNING *`,
      [name, data ? JSON.stringify(data) : null, metadata ? JSON.stringify(metadata) : null, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Tool data update error:', error);
    res.status(500).json({ error: 'Failed to update tool data' });
  }
});

// Delete tool data
router.delete('/:id', authenticate, async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    // Verify ownership
    const result = await pool.query(
      'DELETE FROM tool_data WHERE id = $1 AND created_by = $2 RETURNING id',
      [id, req.user!.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Tool data not found or access denied' });
    }

    res.json({ message: 'Tool data deleted successfully' });
  } catch (error) {
    console.error('Tool data delete error:', error);
    res.status(500).json({ error: 'Failed to delete tool data' });
  }
});

export default router;