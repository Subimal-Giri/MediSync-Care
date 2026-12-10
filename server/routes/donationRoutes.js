const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const permissionMiddleware = require('../middleware/permissionMiddleware');
const validate = require('../middleware/validationMiddleware');
const { createDonationSchema, reviewDonationSchema } = require('../validators/donationValidator');
const ctrl = require('../controllers/donor/donationController');

router.use(authMiddleware);
router.get('/pending', permissionMiddleware('VERIFY_DONATIONS'), ctrl.listPendingDonations);
router.patch('/:id/verify', permissionMiddleware('VERIFY_DONATIONS'), ctrl.verifyDonation);
router.patch('/:id/approve', permissionMiddleware('VERIFY_DONATIONS'), validate(reviewDonationSchema.partial()), ctrl.approveDonation);
router.patch('/:id/reject', permissionMiddleware('VERIFY_DONATIONS'), ctrl.rejectDonation);

router.post('/', validate(createDonationSchema), ctrl.createDonation);
router.get('/', ctrl.listMyDonations);
router.get('/:id', ctrl.getDonationById);
router.patch('/:id/cancel', ctrl.cancelDonation);

module.exports = router;
