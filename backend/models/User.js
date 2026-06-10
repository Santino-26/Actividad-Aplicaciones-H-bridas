import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, '../data/users.json');

class User {
    async find() {
        try {
            if (!fs.existsSync(filePath)) return [];
            const data = fs.readFileSync(filePath, 'utf-8');
            return JSON.parse(data || '[]');
        } catch (error) {
            return [];
        }
    }

    async findByEmail(email) {
        const users = await this.find();
        return users.find(user => user.email === email) || null;
    }

    async save(userData) {
        const users = await this.find();
        
        const crypto = await import('crypto');
        const newUser = {
            ...userData,
            id: crypto.randomUUID()
        };

        users.push(newUser);
        
        fs.writeFileSync(filePath, JSON.stringify(users, null, 2), 'utf-8');
        return newUser.id;
    }
}

export default User;