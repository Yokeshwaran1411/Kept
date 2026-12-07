const db = require('../configs/db');

class SubscriptionModel {
    async create({ ctid, type, name, duration, amount, renewal_date, method, method_details }) {
        console.log(`[SubscriptionModel.create] Creating subscription "${name}" for ctid: ${ctid}, amount: ${amount}`);
        try {
            const query = `INSERT INTO subscriptions.subscriptions
                (ctid, type, name, duration, amount, renewal_date, method, method_details)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
            const [result] = await db.execute(query, [ctid, type, name, duration || 'Monthly', amount || null, renewal_date || null, method || null, method_details || null]);
            console.log(`[SubscriptionModel.create] Subscription "${name}" created with ID: ${result.insertId} for ctid: ${ctid}`);
            return { id: result.insertId, ctid, type, name, duration: duration || 'Monthly', amount, renewal_date, method, method_details };
        } catch (error) {
            console.error(`[SubscriptionModel.create] Failed to create subscription "${name}" for ctid ${ctid}:`, error.message);
            throw error;
        }
    }

    async findByCtid(ctid) {
        console.log(`[SubscriptionModel.findByCtid] Fetching subscriptions for ctid: ${ctid}`);
        try {
            const query = 'SELECT * FROM subscriptions.subscriptions WHERE ctid = ? ORDER BY created_at DESC';
            const [rows] = await db.execute(query, [ctid]);
            console.log(`[SubscriptionModel.findByCtid] Retrieved ${rows.length} subscriptions for ctid: ${ctid}`);
            return rows;
        } catch (error) {
            console.error(`[SubscriptionModel.findByCtid] Failed fetching subscriptions for ctid ${ctid}:`, error.message);
            throw error;
        }
    }

    async update(id, { type, name, duration, amount, renewal_date, method, method_details }) {
        console.log(`[SubscriptionModel.update] Updating subscription ID: ${id} ("${name}")`);
        try {
            const query = `UPDATE subscriptions.subscriptions
                SET type = ?, name = ?, duration = ?, amount = ?, renewal_date = ?, method = ?, method_details = ?
                WHERE id = ?`;
            const [result] = await db.execute(query, [type, name, duration || 'Monthly', amount || null, renewal_date || null, method || null, method_details || null, id]);
            console.log(`[SubscriptionModel.update] Updated subscription ID: ${id}. Affected rows: ${result.affectedRows}`);
            return { id, type, name, duration: duration || 'Monthly', amount, renewal_date, method, method_details };
        } catch (error) {
            console.error(`[SubscriptionModel.update] Failed updating subscription ID ${id}:`, error.message);
            throw error;
        }
    }

    async delete(id) {
        console.log(`[SubscriptionModel.delete] Deleting subscription ID: ${id}`);
        try {
            const [result] = await db.execute('DELETE FROM subscriptions.subscriptions WHERE id = ?', [id]);
            console.log(`[SubscriptionModel.delete] Subscription ID: ${id} deleted. Affected rows: ${result.affectedRows}`);
            return true;
        } catch (error) {
            console.error(`[SubscriptionModel.delete] Failed deleting subscription ID ${id}:`, error.message);
            throw error;
        }
    }
}

module.exports = new SubscriptionModel();
