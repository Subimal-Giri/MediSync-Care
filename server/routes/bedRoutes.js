const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const permissionMiddleware = require('../middleware/permissionMiddleware');
const validate = require('../middleware/validationMiddleware');
const { createBedSchema, updateBedStatusSchema } = require('../validators/bedValidator');
const ctrl = require('../controllers/bed/bedController');

router.get('/available', ctrl.listAvailableBeds);
router.get('/hospital/:hospitalId', ctrl.listByHospital);
router.get('/:id', ctrl.getBedById);
router.get('/', ctrl.listBeds);

router.use(authMiddleware);
router.post('/', permissionMiddleware('MANAGE_BEDS'), validate(createBedSchema), ctrl.createBed);
router.patch('/:id', permissionMiddleware('MANAGE_BEDS'), ctrl.updateBed);
router.patch('/:id/status', permissionMiddleware('MANAGE_BEDS'), validate(updateBedStatusSchema), ctrl.updateBedStatus);
router.delete('/:id', permissionMiddleware('MANAGE_BEDS'), ctrl.deleteBed);

module.exports = router;
