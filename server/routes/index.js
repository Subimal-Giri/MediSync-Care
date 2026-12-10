const router = require('express').Router();

router.use('/auth', require('./authRoutes'));
router.use('/users', require('./userRoutes'));
router.use('/hospitals', require('./hospitalRoutes'));
router.use('/beds', require('./bedRoutes'));
router.use('/bed-requests', require('./bedRequestRoutes'));
router.use('/donors', require('./donorRoutes'));
router.use('/donations', require('./donationRoutes'));
router.use('/receivers', require('./receiverRoutes'));
router.use('/blood', require('./bloodRoutes'));
router.use('/blood-requests', require('./bloodRequestRoutes'));
router.use('/notifications', require('./notificationRoutes'));
router.use('/admin', require('./adminRoutes'));
router.use('/blockchain', require('./blockchainRoutes'));
router.use('/emergency', require('./emergencyRoutes'));

router.get('/health', (req, res) => res.json({ success: true, message: 'MediSync Care API is healthy', timestamp: new Date() }));

module.exports = router;
