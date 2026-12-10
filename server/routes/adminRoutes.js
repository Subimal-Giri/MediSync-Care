const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const { ROLES } = require('../constants/roles');
const adminCtrl = require('../controllers/admin/adminController');
const userMgmtCtrl = require('../controllers/admin/userManagementController');
const reportCtrl = require('../controllers/admin/reportController');
const activityCtrl = require('../controllers/admin/activityController');

router.use(authMiddleware, roleMiddleware(ROLES.ADMIN));

router.get('/dashboard', adminCtrl.getDashboard);
router.get('/users', userMgmtCtrl.listUsers);
router.patch('/users/:id', userMgmtCtrl.updateUser);
router.delete('/users/:id', userMgmtCtrl.deactivateUser);
router.get('/reports/beds', reportCtrl.bedReport);
router.get('/reports/blood', reportCtrl.bloodReport);
router.get('/reports/donations', reportCtrl.donationReport);
router.get('/reports/requests', reportCtrl.requestReport);
router.get('/activity-logs', activityCtrl.listActivity);

module.exports = router;
