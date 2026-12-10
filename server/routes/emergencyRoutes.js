const router = require('express').Router();
const ctrl = require('../controllers/hospital/hospitalController');

// Emergency search is deliberately public/unauthenticated - a person in
// crisis should not be blocked by a login screen to find a nearby hospital.
router.post('/', ctrl.emergencySearch);

module.exports = router;
