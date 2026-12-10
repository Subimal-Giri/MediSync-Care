const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const validate = require('../middleware/validationMiddleware');
const { upsertReceiverProfileSchema } = require('../validators/receiverValidator');
const ctrl = require('../controllers/receiver/receiverController');

router.use(authMiddleware);
router.get('/profile', ctrl.getMyProfile);
router.patch('/profile', validate(upsertReceiverProfileSchema), ctrl.upsertMyProfile);

module.exports = router;
