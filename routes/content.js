const express = require("express");
const router = express.Router();
const Content = require("../models/Content");

// GET CONTENT BY KEY
router.get("/:key", async (req, res) => {
  try {
    const content = await Content.findOne({ key: req.params.key });

    return res.json({
      success: true,
      data: content ? content.data : {}
    });

  } catch (error) {
    console.error("GET CONTENT ERROR:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// SAVE / UPDATE CONTENT (NO AUTH FOR NOW)
router.post("/:key", async (req, res) => {
  try {
    const updated = await Content.findOneAndUpdate(
      { key: req.params.key },
      {
        key: req.params.key,
        data: req.body
      },
      { upsert: true, new: true }
    );

    return res.json({
      success: true,
      data: updated.data,
    });

  } catch (error) {
    console.error("SAVE CONTENT ERROR:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

module.exports = router;
