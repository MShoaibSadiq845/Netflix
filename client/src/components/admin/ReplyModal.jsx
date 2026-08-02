import { useState } from "react";
import { Modal } from "../common/Modal";

export const ReplyModal = ({ isOpen, onClose, application, onSubmit }) => {
  const [replyMessage, setReplyMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!replyMessage.trim()) return;

    setSending(true);
    try {
      await onSubmit(application._id, replyMessage);
      setReplyMessage("");
      onClose();
    } finally {
      setSending(false);
    }
  };

  if (!application) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Reply to ${application.userName}`}>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <label style={{ fontSize: 11, color: "#888", display: "block", marginBottom: 6 }}>User Email</label>
          <input
            type="text"
            readOnly
            value={application.userEmail}
            style={{
              width: "100%",
              background: "#161616",
              border: "1px solid #262626",
              borderRadius: 8,
              padding: "10px 14px",
              fontSize: 13,
              color: "#aaa",
              outline: "none"
            }}
          />
        </div>

        <div>
          <label style={{ fontSize: 11, color: "#888", display: "block", marginBottom: 6 }}>Original Message</label>
          <div
            style={{
              background: "#161616",
              border: "1px solid #262626",
              borderRadius: 8,
              padding: "12px 14px",
              fontSize: 12,
              color: "#888",
              maxHeight: 120,
              overflowY: "auto",
              whiteSpace: "pre-wrap"
            }}
          >
            {application.message}
          </div>
        </div>

        <div>
          <label style={{ fontSize: 11, color: "#888", display: "block", marginBottom: 6 }}>Custom Email Response</label>
          <textarea
            placeholder="Write your response message here..."
            required
            value={replyMessage}
            onChange={(e) => setReplyMessage(e.target.value)}
            style={{
              width: "100%",
              height: 120,
              background: "#0F0F0F",
              border: "1px solid #262626",
              borderRadius: 8,
              padding: "10px 14px",
              fontSize: 13,
              color: "#fff",
              outline: "none",
              resize: "none"
            }}
          />
        </div>

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "transparent",
              border: "1px solid #262626",
              color: "#aaa",
              padding: "10px 20px",
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={sending || !replyMessage.trim()}
            className="sv-btn-red"
            style={{
              padding: "10px 24px",
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
              opacity: (sending || !replyMessage.trim()) ? 0.6 : 1
            }}
          >
            {sending ? "Sending..." : "Send Reply"}
          </button>
        </div>
      </form>
    </Modal>
  );
};
