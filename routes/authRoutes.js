const express = require("express");
const passport = require("passport");
const User = require("../models/User");
const router = express.Router();

// Signup form
router.get("/signup", (req, res) => {
  res.render("signup");
});

// Handle signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, idNo, phone, role, location, password } = req.body;

    const newUser = new User({ name, email, idNo, phone, role, location });

    await User.register(newUser, password); // passport-local-mongoose handles hashing

    res.redirect("/login");
  } catch (err) {
    console.error(err);
    res.render("signup", { error: "Signup failed, try again." });
  }
});

// Login form
router.get("/login", (req, res) => {
  res.render("login");
});

// Handle login with role-based dashboard
router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.redirect("/login");

    req.logIn(user, (err) => {
      if (err) return next(err);

      // Redirect based on user role
      if (user.role === "donor") {
        return res.redirect("/dashboard"); // donor
      } else if (user.role === "recipient") {
        return res.redirect("/recipient/dashboard");
      } else {
        return res.redirect("/login"); // fallback
      }
    });
  })(req, res, next);
});




// Logout
router.get("/logout", (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    res.redirect("/login");
  });
});




module.exports = router;
