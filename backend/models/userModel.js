const db = require('../configs/db');

class UserModel {
    async create({ name, mail, password }) {
        console.log(`[UserModel.create] Initiating user creation for email: ${mail}`);
        try {
            const query = 'INSERT INTO user.users (name, mail, password) VALUES (?, ?, ?)';
            const [result] = await db.execute(query, [name, mail, password]);
            console.log(`[UserModel.create] User created successfully. ID: ${result.insertId}, Email: ${mail}`);
            return { id: result.insertId, name, mail };
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                console.warn(`[UserModel.create] Duplicate entry for email: ${mail}`);
                throw new Error('A user with this email already exists.');
            }
            console.error(`[UserModel.create] Error creating user (${mail}):`, error.message);
            throw error;
        }
    }

    async findByMail(mail) {
        console.log(`[UserModel.findByMail] Searching for user by email: ${mail}`);
        try {
            const query = 'SELECT * FROM user.users WHERE mail = ?';
            const [rows] = await db.execute(query, [mail]);
            if (rows.length > 0) {
                console.log(`[UserModel.findByMail] Found user ID: ${rows[0].id} for email: ${mail}`);
            } else {
                console.log(`[UserModel.findByMail] No user found for email: ${mail}`);
            }
            return rows[0];
        } catch (error) {
            console.error(`[UserModel.findByMail] Error looking up user by email (${mail}):`, error.message);
            throw error;
        }
    }

    async update(id, { name, mail }) {
        console.log(`[UserModel.update] Updating user ID: ${id}, Name: ${name}, Email: ${mail}`);
        try {
            const query = 'UPDATE user.users SET name = ?, mail = ? WHERE id = ?';
            const [result] = await db.execute(query, [name, mail, id]);
            console.log(`[UserModel.update] User ID: ${id} updated successfully. Affected rows: ${result.affectedRows}`);
            return { id, name, mail };
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                console.warn(`[UserModel.update] Duplicate entry collision for email: ${mail}`);
                throw new Error('A user with this email already exists.');
            }
            console.error(`[UserModel.update] Error updating user ID: ${id}:`, error.message);
            throw error;
        }
    }
}

module.exports = new UserModel();
