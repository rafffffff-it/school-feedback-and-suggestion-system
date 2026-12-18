const express = require('express');
const router = express.Router();
const db = require('../config/db');

function isAdmin(req, res, next) {
    if (req.session.user && req.session.user.role === 'admin') {
        return next();
    }

    res.status(403).render('auth/login', {
        error: 'YOU ARE NOT ALLOWED TO ACCESS THIS PAGE!',
        successMessage: null
    });
}

router.get('/dashboard', isAdmin, async (req, res) => {
    try {
        const [tickets] = await db.query('SELECT * FROM tickets ORDER BY created_at DESC');

        // Summary counts by status
        const [statusRows] = await db.query(
            'SELECT status, COUNT(*) AS count FROM tickets GROUP BY status'
        );

        // Summary counts by category
        const [categoryRows] = await db.query(
            'SELECT category, COUNT(*) AS count FROM tickets GROUP BY category'
        );

        // Build clean analytics object
        const statusCounts = {
            'Submitted': 0,
            'Under Review': 0,
            'In Progress': 0,
            'Resolved': 0,
            'Closed': 0
        };
        statusRows.forEach(row => {
            if (statusCounts.hasOwnProperty(row.status)) {
                statusCounts[row.status] = row.count;
            }
        });

        const analytics = {
            total: tickets.length,
            active: statusCounts['Submitted'] + statusCounts['Under Review'] + statusCounts['In Progress'],
            resolved: statusCounts['Resolved'] + statusCounts['Closed'],
            statusCounts,
            categoryRows
        };

        res.render('admin/dashboard', { tickets, analytics });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error while loading admin dashboard.');
    }
});

router.post('/ticket/:id/update', isAdmin, async (req, res) => {
    try {
        const ticketId = req.params.id;
        const { status, admin_remarks } = req.body;
        const validStatuses = ['Submitted', 'Under Review', 'In Progress', 'Resolved', 'Closed'];

        if (!/^\d+$/.test(ticketId) || !validStatuses.includes(status)) {
            return res.status(400).send('Invalid ticket update.');
        }

        const remarks = typeof admin_remarks === 'string'
            ? admin_remarks.trim().slice(0, 500)
            : '';

        await db.query(
            'UPDATE tickets SET status = ?, admin_remarks = ? WHERE id = ?',
            [status, remarks, ticketId]
        );

        res.redirect('/admin/dashboard');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error while updating ticket status.');
    }
});

module.exports = router;