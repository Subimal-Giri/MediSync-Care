const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const permissionMiddleware = require('../middleware/permissionMiddleware');
const validate = require('../middleware/validationMiddleware');
const { createBloodRequestSchema } = require('../validators/bloodRequestValidator');
const ctrl = require('../controllers/bloodRequest/bloodRequestController');

router.use(authMiddleware);
router.get('/pending', permissionMiddleware('APPROVE_BLOOD_REQUESTS'), ctrl.listPendingRequests);
router.patch('/:id/approve', permissionMiddleware('APPROVE_BLOOD_REQUESTS'), ctrl.approveRequest);
router.patch('/:id/reject', permissionMiddleware('APPROVE_BLOOD_REQUESTS'), ctrl.rejectRequest);
router.patch('/:id/fulfill', permissionMiddleware('APPROVE_BLOOD_REQUESTS'), ctrl.fulfillRequest);

router.post('/', validate(createBloodRequestSchema), ctrl.createBloodRequest);
router.get('/', ctrl.listMyRequests);
router.get('/:id', ctrl.getRequestById);
router.patch('/:id/cancel', ctrl.cancelRequest);

module.exports = router;
