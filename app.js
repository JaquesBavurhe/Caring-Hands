//1.Dependencies
const express = require('express');
const path = require('path');
const mongoose = require('mongoose')
const passport = require('passport');
const moment = require('moment');
const expressSession = require('express-session')({
  secret: 'jaques',
  resave: false,
  saveUninitialized: false
});

require('dotenv').config();

// import user model
const User = require("./models/User")

//import routes
const indexRoutes = require("./routes/indexRoutes");
const authRoutes = require("./routes/authRoutes");
const recipientRoutes = require("./routes/recipientRoutes");
const donorRoutes = require("./routes/donorRoutes");

//2.App setup
const app = express();
const port = process.env.port || 5000;

//3. CONFIGURATIONS
app.locals.moment = moment;
mongoose.connect(process.env.DATABASE)
mongoose.connection
  .once('open', () => {
    console.log('Mongoose connection open!!')
  })
  .on('error', (error) => {
    console.error(`Connection error:${error.message}`)
  });

// Set view engine
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// Make uploads folder public (to serve images)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


//4.MIDDLEWARE
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  res.locals.user = req.user; // user is available in all views
  next();
});

//express session configs
app.use(expressSession);
app.use(passport.initialize());
app.use(passport.session());

//passport configs
passport.use(User.createStrategy());
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

//5.USE IMPORTED ROUTES 
app.use("/", indexRoutes);
app.use("/", authRoutes);
app.use("/", recipientRoutes);
app.use("/", donorRoutes);

// //for non-existing routes
// app.use((req, res) => {
//   res.status(404).render('404', { title: '404 - Not Found' }); //always above the server

// });

//6. Starting the server
app.listen(port, () => console.log
  (`listening on port ${port}`));