const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const validate = require('../middleware/validationMiddleware');
const { upsertDonorProfileSchema } = require('../validators/donorValidator');
const ctrl = require('../controllers/donor/donorController');

router.use(authMiddleware);
router.get('/profile', ctrl.getMyProfile);
router.patch('/profile', validate(upsertDonorProfileSchema), ctrl.upsertMyProfile);

module.exports = router;
