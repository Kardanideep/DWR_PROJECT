const transporter = require("./mailer");
const { generateOTP, getExpiry } = require("./otp");

const sendEmailOtp = async (Model, email) => {
  const otp = generateOTP();

  await Model.findOneAndUpdate(
    { email },
    {
      emailOtp: otp,
      emailOtpExpiry: getExpiry(),
      isEmailVerified: false,
    }
  );

  await transporter.sendMail({
    from: `"Your App" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Email Verification OTP",
    html: `
      <h2>Your OTP is: <b>${otp}</b></h2>
      <p>Valid for 5 minutes</p>
    `,
  });
};

module.exports = sendEmailOtp;
