const User = require('../models/user_model');

exports.addUser = async (req, res) => {
  try {
    const { name, email, age } = req.body;

    if (!name || !email || !age) {
      return res.status(400).json({ success: false, message: 'Name, email, and age are required' });
    }

    const newUser = await User.create({ name, email, age });

    res.status(201).json({
      success: true,
      message: 'User added successfully',
      user: newUser
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json({
      success: true,
      count: users.length,
      users
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
