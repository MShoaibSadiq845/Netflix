export const checkSubscription = async (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "User authentication required" });
  }

  const now = new Date();
  let hasAccess = false;

  // 1. Check Paid Subscription
  if (
    req.user.isSubscribed &&
    req.user.subscriptionExpiresAt &&
    new Date(req.user.subscriptionExpiresAt) > now
  ) {
    hasAccess = true;
  }
  // 2. Check Free Trial (if subscriptionType is trial or has active trialExpiresAt)
  else if (
    req.user.isSubscribed &&
    req.user.trialExpiresAt &&
    new Date(req.user.trialExpiresAt) > now
  ) {
    hasAccess = true;
  }

  if (hasAccess) {
    return next();
  }

  // Auto-expire state in DB if expired but still labeled as subscribed
  if (req.user.isSubscribed) {
    try {
      req.user.isSubscribed = false;
      req.user.subscriptionPlan = null;
      req.user.subscriptionType = "none";
      await req.user.save();
    } catch (dbErr) {
      console.error("Failed to auto-expire user subscription in database:", dbErr);
    }
  }

  res.status(403).json({ message: "Active subscription required to watch or download content" });
};