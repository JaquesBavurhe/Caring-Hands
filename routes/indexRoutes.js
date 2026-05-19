const express = require("express");
const passport = require("passport");
const router = express.Router();

router.get("/", (req, res) => {
  res.render("index", { title: "Caring Hands - Community Sharing" });
});

module.exports = router;
