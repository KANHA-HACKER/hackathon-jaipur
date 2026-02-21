const express = require("express");
const router = express.Router();
const { messages, users, businesses, products, nextId } = require("../data/db");
const { authenticate } = require("../middleware/auth");

// GET /api/messages — get user's messages (sent and received)
router.get("/", authenticate, (req, res) => {
  const userId = req.user.id;
  const { type = "all" } = req.query;

  let result = messages.filter(
    (m) => m.senderId === userId || m.receiverId === userId
  );

  if (type === "sent") result = result.filter((m) => m.senderId === userId);
  if (type === "received") result = result.filter((m) => m.receiverId === userId);

  const enriched = result.map((m) => {
    const sender = users.find((u) => u.id === m.senderId);
    const receiver = users.find((u) => u.id === m.receiverId);
    const business = m.businessId ? businesses.find((b) => b.id === m.businessId) : null;
    const product = m.productId ? products.find((p) => p.id === m.productId) : null;
    return {
      ...m,
      senderName: sender?.name || "Unknown",
      receiverName: receiver?.name || "Unknown",
      businessName: business?.name || null,
      productName: product?.name || null,
    };
  });

  const unreadCount = enriched.filter((m) => m.receiverId === userId && !m.read).length;

  res.json({ success: true, count: enriched.length, unreadCount, messages: enriched });
});

// GET /api/messages/:id
router.get("/:id", authenticate, (req, res) => {
  const message = messages.find((m) => m.id === req.params.id);
  if (!message) return res.status(404).json({ success: false, message: "Message not found" });
  if (message.senderId !== req.user.id && message.receiverId !== req.user.id)
    return res.status(403).json({ success: false, message: "Not authorized" });

  // Mark as read if receiver
  if (message.receiverId === req.user.id) message.read = true;

  res.json({ success: true, message });
});

// POST /api/messages — send a new message / inquiry
router.post("/", authenticate, (req, res) => {
  const { receiverId, businessId, productId, subject, message: msgBody } = req.body;
  if (!receiverId || !msgBody)
    return res.status(400).json({ success: false, message: "Receiver and message are required" });

  // Find receiver by userId or businessOwnerId
  let actualReceiverId = receiverId;
  if (businessId) {
    const business = businesses.find((b) => b.id === businessId);
    if (business) actualReceiverId = business.ownerId;
  }

  const receiver = users.find((u) => u.id === actualReceiverId);
  if (!receiver) return res.status(404).json({ success: false, message: "Receiver not found" });

  const newMessage = {
    id: `m${nextId.message++}`,
    senderId: req.user.id,
    receiverId: actualReceiverId,
    businessId: businessId || null,
    productId: productId || null,
    subject: subject || "Inquiry",
    message: msgBody,
    read: false,
    createdAt: new Date().toISOString(),
    replies: [],
  };

  messages.push(newMessage);
  res.status(201).json({ success: true, message: newMessage });
});

// POST /api/messages/:id/reply — reply to a message
router.post("/:id/reply", authenticate, (req, res) => {
  const { message: replyBody } = req.body;
  if (!replyBody) return res.status(400).json({ success: false, message: "Reply message is required" });

  const msgIndex = messages.findIndex((m) => m.id === req.params.id);
  if (msgIndex === -1) return res.status(404).json({ success: false, message: "Message not found" });

  const msg = messages[msgIndex];
  if (msg.senderId !== req.user.id && msg.receiverId !== req.user.id)
    return res.status(403).json({ success: false, message: "Not authorized" });

  const reply = {
    id: `m${nextId.message++}r${msg.replies.length + 1}`,
    senderId: req.user.id,
    message: replyBody,
    createdAt: new Date().toISOString(),
  };

  messages[msgIndex].replies.push(reply);
  messages[msgIndex].read = false; // mark unread for receiver

  res.json({ success: true, reply });
});

// PUT /api/messages/:id/read — mark as read
router.put("/:id/read", authenticate, (req, res) => {
  const msg = messages.find((m) => m.id === req.params.id);
  if (!msg) return res.status(404).json({ success: false, message: "Message not found" });
  if (msg.receiverId !== req.user.id)
    return res.status(403).json({ success: false, message: "Not authorized" });

  msg.read = true;
  res.json({ success: true, message: "Marked as read" });
});

module.exports = router;
