const router = require('express').Router();
const authMiddleware = require('../middleware/authMiddleware');
const validate = require('../middleware/validationMiddleware');
const { updateUserSchema } = require('../validators/userValidator');
const { updateMe, getUserById } = require('../controllers/user/userController');

router.use(authMiddleware);
router.patch('/me', validate(updateUserSchema), updateMe);
router.get('/:id', getUserById);

module.exports = router;
