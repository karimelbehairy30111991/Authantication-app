const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');
const verifyJWT = require('../middleware/verifyJWT');

router.use(verifyJWT) // Protect all routes after this middleware;
router.route('/').get(usersController.getAllUsers);


module.exports = router;