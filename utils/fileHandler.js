const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data.json');

const readData = () => {
    try {
        const jsonData = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(jsonData);
    } catch (error) {
        return { users: [], products: [], orders: [] };
    }
};

const writeData = (data) => {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 4), 'utf8');
};

module.exports = { readData, writeData };
