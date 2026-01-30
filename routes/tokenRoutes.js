const express = require("express");
const { v4: uuidv4 } = require("uuid");
const { slots, tokens } = require("../data/store");

const router = express.Router();

// Create token
router.post("/token", (req, res) => {
  const { slotId, patientType } = req.body;

  const slot = slots.find(s => s.id === slotId);
  if (!slot) return res.status(404).json({ message: "Slot not found" });

  const activeTokens = tokens.filter(
    t => t.slotId === slotId && t.status === "ACTIVE"
  );

  if (activeTokens.length >= slot.capacity && patientType !== "EMERGENCY") {
    return res.json({ message: "Slot full, added to waiting list" });
  }

  const token = {
    id: uuidv4(),
    slotId,
    patientType,
    status: "ACTIVE"
  };

  tokens.push(token);
  res.json(token);
});

// Cancel token
router.post("/token/:id/cancel", (req, res) => {
  const token = tokens.find(t => t.id === req.params.id);
  if (!token) return res.status(404).json({ message: "Token not found" });

  token.status = "CANCELLED";
  res.json({ message: "Token cancelled" });
});

// Get slot status
router.get("/slot/:id", (req, res) => {
  const slotTokens = tokens.filter(t => t.slotId === req.params.id);
  res.json(slotTokens);
});

module.exports = router;
