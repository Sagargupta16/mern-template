import mongoose from 'mongoose';

const otpSchema = new mongoose.Schema(
  {
    email: { type: String, required: true },
    otp: { type: String, required: true },
    attempts: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model('Otp', otpSchema);
