const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticate, authorize } = require('../middleware/auth');

// All routes require user authentication
router.use(authenticate);

router.get('/stores', userController.getAllStores);
router.get('/stores/:storeId', userController.getStoreDetails);
router.post('/ratings', userController.submitRating);

module.exports = router;
