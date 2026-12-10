const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const ctrl = require('../controllers/blockchain/blockchainController');

// Read-only audit trail - any authenticated user can verify an event that
// concerns them; nothing here exposes patient/donor personal data (see
// docs/blockchain/BLOCKCHAIN_DESIGN.md).
router.use(authMiddleware);
router.get('/events', ctrl.listEvents);
router.get('/events/:id', ctrl.getEventById);
router.get('/verify/:id', ctrl.verifyEvent);
router.get('/transactions/:hash', ctrl.getByHash);

module.exports = router;
