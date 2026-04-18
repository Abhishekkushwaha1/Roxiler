const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/auth');

// All routes require admin authentication
router.use(authenticate, authorize('admin'));

router.get('/dashboard', adminController.getDashboard);
router.post('/users', adminController.addUser);
router.post('/stores', adminController.addStore);
router.get('/users', adminController.getUsers);
router.get('/users/:userId', adminController.getUserDetails);
router.get('/stores', adminController.getStores);
router.get('/ratings', adminController.getStoreRatings);

module.exports = router;
