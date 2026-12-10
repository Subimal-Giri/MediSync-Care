const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const permissionMiddleware = require('../middleware/permissionMiddleware');
const validate = require('../middleware/validationMiddleware');
const { createBedRequestSchema } = require('../validators/bedRequestValidator');
const ctrl = require('../controllers/bed/bedRequestController');

router.use(authMiddleware);
router.post('/', validate(createBedRequestSchema), ctrl.createBedRequest);
router.get('/pending', permissionMiddleware('APPROVE_BED_REQUESTS'), ctrl.listPendingRequests);
router.get('/', ctrl.listMyRequests);
router.get('/:id', ctrl.getRequestById);
router.patch('/:id/cancel', ctrl.cancelRequest);
router.patch('/:id/approve', permissionMiddleware('APPROVE_BED_REQUESTS'), ctrl.approveRequest);
router.patch('/:id/reject', permissionMiddleware('APPROVE_BED_REQUESTS'), ctrl.rejectRequest);
router.patch('/:id/allocate', permissionMiddleware('APPROVE_BED_REQUESTS'), ctrl.allocateRequest);

module.exports = router;
