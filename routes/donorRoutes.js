const express = require("express");
const upload = require("../middleware/upload");
const path = require("path");
const Item = require("../models/Item");
const ensureLoggedIn = require("connect-ensure-login").ensureLoggedIn;

const router = express.Router();


// Donor dashboard
router.get("/dashboard", ensureLoggedIn("/login"), async (req, res) => {
  try {
    const items = await Item.find({ donor: req.user._id }).populate("claimedBy");
    res.render("donorDashboard", { user: req.user, items });
  } catch (err) {
    console.error("Error loading donor dashboard:", err);
    res.status(500).send("Server error");
  }
});


// Post new item
// POST donor item
router.post(
  "/items",
  ensureLoggedIn("/login"),
  upload.single("image"), // use multer middleware here
  async (req, res) => {
    try {
      const { title, description, category, condition, expiryDate, location } = req.body;

      const newItem = new Item({
        title,
        description,
        category,
        condition,
        expiryDate,
        location,
        image: req.file ? `/uploads/${req.file.filename}` : null,
        donor: req.user._id,
      });

      await newItem.save();
      res.redirect("/dashboard");
    } catch (err) {
      console.error("Error posting item:", err);
      res.status(500).send("Server error");
    }
  }
);

// Update status (e.g., mark as taken)
router.post("/items/:id/status", ensureLoggedIn("/login"), async (req, res) => {
  await Item.findByIdAndUpdate(req.params.id, { status: req.body.status });
  res.redirect("/dashboard");
});

module.exports = router;
