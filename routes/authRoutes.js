const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');


router.get('/register', authController.showRegister);

router.post('/register', authController.registerUser);

router.get('/login', authController.showLogin);

router.get('/home', authController.isAuthenticated, authController.showHome); 

router.get('/logout', authController.logout);


module.exports = router;