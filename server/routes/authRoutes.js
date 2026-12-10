const router = require('express').Router();
const register = require('../controllers/auth/registerController');
const login = require('../controllers/auth/loginController');
const logout = require('../controllers/auth/logoutController');
const refresh = require('../controllers/auth/refreshController');
const { forgotPassword, resetPassword } = require('../controllers/auth/passwordController');
const { getMe, verifyEmail } = require('../controllers/auth/verificationController');
const validate = require('../middleware/validationMiddleware');
const authMiddleware = require('../middleware/authMiddleware');
const { authLimiter } = require('../middleware/rateLimitMiddleware');
const { registerSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } = require('../validators/authValidator');

router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);
router.post('/logout', logout);
router.post('/refresh', refresh);
router.get('/me', authMiddleware, getMe);
router.get('/verify-email', verifyEmail);
router.post('/forgot-password', authLimiter, validate(forgotPasswordSchema), forgotPassword);
router.post('/reset-password', authLimiter, validate(resetPasswordSchema), resetPassword);

module.exports = router;
