const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/', userController.registerUser);
router.get('/', userController.getAllUsers);
router.get('/id/:id', userController.getUserById);
router.get('/byName/:name', userController.getUserByName);
router.delete('/id/:id', userController.deleteUser);
router.put('/id/:id', userController.updateUser);
module.exports = router;
