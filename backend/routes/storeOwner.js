const express = require('express');
const router = express.Router();
const storeOwnerController = require('../controllers/storeOwnerController');
const { authenticate, authorize } = require('../middleware/auth');

// All routes require store owner authentication
router.use(authenticate, authorize('store_owner'));

router.get('/stores', storeOwnerController.getMyStores);
router.get('/stores/:storeId/ratings', storeOwnerController.getStoreRatings);

module.exports = router;
