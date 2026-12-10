const asyncHandler = require('../../utils/asyncHandler');
const ApiResponse = require('../../utils/ApiResponse');
const ApiError = require('../../utils/ApiError');
const User = require('../../models/User');
const { createResetToken, verifyResetToken } = require('../../services/auth/passwordService');
const { sendMail } = require('../../services/auth/emailVerificationService');
const config = require('../../config/env');

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  // Always respond 200 to avoid leaking which emails are registered.
  if (user) {
    const token = createResetToken(user);
    const resetUrl = `${config.clientUrl}/reset-password?token=${token}`;
    await sendMail({
      to: user.email,
      subject: 'Reset your MediSync Care password',
      html: `<p>Click <a href="${resetUrl}">here</a> to reset your password. This link expires in 30 minutes.</p>`,
    });
  }
  res.json(new ApiResponse(200, null, 'If that email is registered, a reset link has been sent.'));
});

const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body;
  let payload;
  try {
    payload = verifyResetToken(token);
  } catch {
    throw ApiError.badRequest('Invalid or expired reset token');
  }
  const user = await User.findById(payload.sub);
  if (!user) throw ApiError.notFound('Account not found');
  user.password = password;
  await user.save();
  res.json(new ApiResponse(200, null, 'Password reset successfully'));
});

module.exports = { forgotPassword, resetPassword };
