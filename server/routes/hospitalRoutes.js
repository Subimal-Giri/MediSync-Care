const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const permissionMiddleware = require('../middleware/permissionMiddleware');
const validate = require('../middleware/validationMiddleware');
const { createHospitalSchema } = require('../validators/hospitalValidator');
const ctrl = require('../controllers/hospital/hospitalController');
const bloodInventoryCtrl = require('../controllers/blood/bloodInventoryController');

// Public - anyone can search hospitals/nearby resources without logging in.
router.get('/', ctrl.listHospitals);
router.get('/nearby', ctrl.getNearbyHospitals);
router.get('/nearby-blood', bloodInventoryCtrl.searchNearbyByBlood);
router.get('/:id', ctrl.getHospitalById);

router.post('/', authMiddleware, permissionMiddleware('MANAGE_HOSPITALS'), validate(createHospitalSchema), ctrl.createHospital);
router.patch('/:id', authMiddleware, permissionMiddleware('MANAGE_HOSPITALS'), ctrl.updateHospital);
router.delete('/:id', authMiddleware, permissionMiddleware('MANAGE_HOSPITALS'), ctrl.deleteHospital);

module.exports = router;
