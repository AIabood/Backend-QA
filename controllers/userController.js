const { readData, writeData } = require('../utils/fileHandler');

exports.registerUser = (req, res) => {
    const data = readData();
    const { name, email, password } = req.body;

    if (!name || !email || !password || !password.length) {
        return res.status(400).json({ error: 'All fields are required' });
    }else if(password.length < 6){
        return res.status(400).json({ error: 'Password must be at least 6 characters long' });
    }


    // Bug 1: Allow invalid email format
    // A proper regex should be used to validate the email, but we intentionally
    // only check if it includes an '@' character, allowing invalid formats like 'test@test'
    if (!email.includes('@gmail.com')) {
        return res.status(400).json({ error: 'Invalid email format' });
    }

    // Check if user already exists
    const existingUser = data.users.find(u => u.email === email);
    if (existingUser) {
        return res.status(400).json({ error: 'User already exists' });
    }

    const newUser = {
        id: Date.now().toString(),
        name,
        email,
        password
    };

    data.users.push(newUser);
    writeData(data);

    res.status(201).json(newUser);
};

exports.getAllUsers = (req, res) => {
    const data = readData();
    res.status(200).json(data.users);
};

exports.getUserById = (req, res) => {
    const data = readData();
    const userId = req.params.id;
    const user = data.users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json(user);
}

exports.getUserByName = (req, res) => {
    const data = readData();
    const userName = req.params.name;

    if (!userName) {
        return res.status(400).json({ error: 'Name is required' });
    }

    const user = data.users.find(u => u.name.toLowerCase() === userName.toLowerCase());
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json(user);
}

exports.deleteUser = (req, res) => {
    const data = readData();
    const userId = req.params.id;
    const user = data.users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    data.users = data.users.filter(u => u.id !== userId);
    writeData(data);
    res.status(200).json(user);
}

exports.updateUser = (req, res) => {
    const data = readData();
    const userId = req.params.id;
    const { name, email, password } = req.body;
    const user = data.users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    if (name) user.name = name;
    if (email) user.email = email;
    if (password) user.password = password;
    writeData(data);
    res.status(200).json(user);
}
