const express = require("express");
const router = express.Router();
const Item = require("../models/Item");
const ensureLoggedIn = require("connect-ensure-login").ensureLoggedIn;

// GET recipient dashboard (with filters)
router.get("/recipient/dashboard", ensureLoggedIn("/login"), async (req, res) => {
  try {
    let filter = { status: "available" };

    if (req.query.category) filter.category = req.query.category;
    if (req.query.location) filter.location = { $regex: req.query.location, $options: "i" };

    const items = await Item.find(filter).populate("donor");
    res.render("recipientDashboard", { user: req.user, items });
  } catch (err) {
    console.error("Error loading dashboard:", err);
    res.status(500).send("Server error");
  }
});

// POST claim an item
router.post("/recipient/items/:id/claim", ensureLoggedIn("/login"), async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item || item.status !== "available") {
      return res.redirect("/recipient/dashboard");
    }

    item.status = "claimed";
    item.claimedBy = req.user._id;
    await item.save();

    res.redirect("/recipient/dashboard");
  } catch (err) {
    console.error("Error claiming item:", err);
    res.status(500).send("Server error");
  }
});

module.exports = router;
