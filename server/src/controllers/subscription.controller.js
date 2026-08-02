import { User } from "../models/User.js";
import { Subscription } from "../models/Subscription.js";
import { CardDetail } from "../models/CardDetail.js";
import { encryptCardNumber } from "../utils/encryption.js";

// Activate Free Trial (1 Day / 24 Hours)
export const activateFreeTrial = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // If trial was already used, check if it has expired or is still active
    if (user.hasUsedTrial) {
      const now = new Date();
      const trialExpired = !user.trialExpiresAt || new Date(user.trialExpiresAt) < now;

      if (trialExpired) {
        // Trial has been used AND it has expired — block access
        return res.status(403).json({
          message: "Your free trial is over. Please buy a subscription.",
          trialExpired: true,
        });
      }

      // Trial is still active — inform the client
      return res.status(400).json({
        message: "Your free trial is already active.",
        trialActive: true,
        trialExpiresAt: user.trialExpiresAt,
      });
    }

    // First time activating free trial
    const now = new Date();
    const endDate = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 hours from now

    user.isSubscribed = true;
    user.hasUsedTrial = true;
    user.trialStartedAt = now;
    user.trialExpiresAt = endDate;
    user.subscriptionPlan = "Free Trial";
    user.subscriptionExpiresAt = endDate;
    user.subscriptionType = "trial";
    await user.save();

    await Subscription.create({
      user: user._id,
      planName: "Free Trial",
      price: 0,
      endDate,
    });

    res.json({ message: "1-Day Free Trial activated successfully!", user });
  } catch (error) {
    console.error("Activate free trial error:", error);
    res.status(500).json({ message: "Failed to activate free trial", error: error.message });
  }
};

// Activate Subscription Plan via Card Details
export const activatePlan = async (req, res) => {
  const { planName, price, durationDays, cardHolderName, cardNumber, expiryDate } = req.body;

  if (!cardNumber || !cardHolderName || !expiryDate) {
    return res.status(400).json({ message: "Card details are required" });
  }

  // 1. Secure Encrypted Card Storage
  const encryptedCard = encryptCardNumber(cardNumber);
  const lastFourDigits = cardNumber.slice(-4);

  await CardDetail.create({
    user: req.user._id,
    cardHolderName,
    encryptedCardNumber: encryptedCard,
    expiryDate,
    lastFourDigits,
  });

  // 2. Logic-Based Plan Activation
  const days = parseInt(durationDays, 10) || 30;
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + days);

  const user = await User.findById(req.user._id);
  user.isSubscribed = true;
  user.subscriptionPlan = planName;
  user.subscriptionExpiresAt = endDate;
  user.subscriptionType = (days === 365) ? "yearly" : "monthly";
  await user.save();

  await Subscription.create({
    user: user._id,
    planName,
    price,
    endDate,
  });

  res.json({ message: `${planName} Plan activated successfully!`, user });
};