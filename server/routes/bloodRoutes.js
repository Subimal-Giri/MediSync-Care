const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const permissionMiddleware = require('../middleware/permissionMiddleware');
const validate = require('../middleware/validationMiddleware');
const { addBloodUnitSchema } = require('../validators/bloodValidator');
const inventoryCtrl = require('../controllers/blood/bloodInventoryController');
const unitCtrl = require('../controllers/blood/bloodUnitController');

// Public read endpoints - anyone can check availability without an account.
router.get('/availability', inventoryCtrl.getAvailability);
router.get('/inventory', inventoryCtrl.getInventory);
router.get('/:bloodGroup', inventoryCtrl.getByGroup);

router.use(authMiddleware);
router.get('/units/expiring', permissionMiddleware('MANAGE_BLOOD_INVENTORY'), unitCtrl.listExpiringUnits);
router.get('/units/low-stock', permissionMiddleware('MANAGE_BLOOD_INVENTORY'), inventoryCtrl.getLowStock);
router.get('/units', permissionMiddleware('MANAGE_BLOOD_INVENTORY'), unitCtrl.listBloodUnits);
router.post('/units', permissionMiddleware('MANAGE_BLOOD_INVENTORY'), validate(addBloodUnitSchema), unitCtrl.addBloodUnit);
router.patch('/units/:id', permissionMiddleware('MANAGE_BLOOD_INVENTORY'), unitCtrl.updateBloodUnit);
router.delete('/units/:id', permissionMiddleware('MANAGE_BLOOD_INVENTORY'), unitCtrl.deleteBloodUnit);

module.exports = router;
