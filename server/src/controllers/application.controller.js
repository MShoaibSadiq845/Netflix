import { Application } from "../models/Application.js";
import { sendApplicationConfirmation, sendAdminReply } from "../utils/emailService.js";

// Submit contact / support form
export const submitApplication = async (req, res) => {
  const { firstName, lastName, email, phone, message } = req.body;

  if (!firstName || !email || !message) {
    return res.status(400).json({ message: "First name, email, and message are required" });
  }

  const userName = `${firstName} ${lastName || ""}`.trim();

  try {
    const application = await Application.create({
      userName,
      userEmail: email,
      phone: phone || "",
      message,
    });

    // Auto send direct email to user (non-blocking / background but handle errors gracefully)
    try {
      await sendApplicationConfirmation(email, userName);
    } catch (emailErr) {
      console.error("Failed to send auto-reply email:", emailErr);
    }

    res.status(201).json({
      message: "We have received your application and will review it as soon as possible.",
      application,
    });
  } catch (error) {
    console.error("Submit application error:", error);
    res.status(500).json({ message: "Failed to submit application form" });
  }
};

// Admin: Get all applications
export const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve applications" });
  }
};

// Admin: Reply to application
export const replyToApplication = async (req, res) => {
  const { id } = req.params;
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ message: "Reply message is required" });
  }

  try {
    const application = await Application.findById(id);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    // Update status in database first (always persisted regardless of email result)
    application.status = "replied";
    application.adminReply = message;
    application.isRead = true; // replying implicitly marks it read
    await application.save();

    // Attempt to send email — wrapped so a broken SMTP config never crashes the endpoint
    try {
      await sendAdminReply(application.userEmail, application.userName, message);
    } catch (emailErr) {
      console.error("Email send failed (SMTP config issue):", emailErr.message);
      // DB is already updated — inform caller that reply was saved but email could not be sent
      return res.status(207).json({
        message: "Reply saved in database but email delivery failed. Check your SMTP configuration.",
        emailError: emailErr.message,
        application,
      });
    }

    res.json({ message: "Reply sent and application updated successfully", application });
  } catch (error) {
    console.error("Reply application error:", error);
    res.status(500).json({ message: "Failed to send reply or update application", error: error.message });
  }
};

// Admin: Toggle Mark as Read
export const toggleReadApplication = async (req, res) => {
  const { id } = req.params;

  try {
    const application = await Application.findById(id);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    application.isRead = !application.isRead;
    application.status = application.isRead ? "read" : "pending";
    await application.save();

    res.json({ message: `Application marked as ${application.isRead ? "read" : "unread"}`, application });
  } catch (error) {
    res.status(500).json({ message: "Failed to update read status" });
  }
};

// Admin: Delete application
export const deleteApplication = async (req, res) => {
  const { id } = req.params;

  try {
    const application = await Application.findByIdAndDelete(id);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json({ message: "Application permanently deleted from database" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete application" });
  }
};
