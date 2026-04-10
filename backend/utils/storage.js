const fs = require('fs-extra');
const path = require('path');

const DB_PATH = path.join(__dirname, '../tasks.json');

const storage = {
    async load() {
        try {
            if (!await fs.exists(DB_PATH)) {
                await fs.writeJson(DB_PATH, []);
                return [];
            }
            return await fs.readJson(DB_PATH);
        } catch (err) {
            console.error('[Storage] Error loading data:', err.message);
            return [];
        }
    },

    async save(data) {
        try {
            await fs.writeJson(DB_PATH, data, { spaces: 2 });
            return true;
        } catch (err) {
            console.error('[Storage] Error saving data:', err.message);
            return false;
        }
    }
};

module.exports = storage;
