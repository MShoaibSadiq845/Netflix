import mongoose from "mongoose";

const cardDetailSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    cardHolderName: { type: String, required: true },
    encryptedCardNumber: { type: String, required: true },
    expiryDate: { type: String, required: true },
    lastFourDigits: { type: String, required: true },
  },
  { timestamps: true }
);

export const CardDetail = mongoose.model("CardDetail", cardDetailSchema);