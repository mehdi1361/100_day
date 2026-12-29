const express = require('express');
const bcrypt = require("bcryptjs");

const db = require('../data/database');
const userValidator = require("../middleware/signup");
const userAuthorization = require("../middleware/login_user");

const { validateSignUpInput, validateSignUpExistingUser } = userValidator;
const { isAuthenticated, isAdmin } = userAuthorization;

const router = express.Router();

router.get('/', function (req, res) {
  res.render('welcome');
});

router.get('/signup', function (req, res) {
  let sessionInputData = req.session.inputData;

  if (!sessionInputData) {
    sessionInputData = {
      hasError: false,
      message: "",
      email: "",
      confirmEmail: "",
      password: ""
    }
  }
  req.session.inputData = null;
  res.render('signup', { sessionInputData });
});

router.post('/signup', validateSignUpInput, validateSignUpExistingUser, async function (req, res) {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 12);
  await db.getDb().collection("users").insertOne({
    email,
    password: hashedPassword
  });
  res.redirect("/login");
});

router.post('/login', async function (req, res, next) {
  const { email, password } = req.body;
  const existingUser = await db.getDb().collection("users").findOne({ email });

  if (!existingUser) {
    console.log(`could not find any user with this email address: ${email}`);
    req.session.loginData = {
      hasError: true, 
      message: "could not find any user with this email address",
      email, 
      password 
    }

    req.session.save(function () {
      res.redirect("/login");
    });
    return;
  }

  const isMatched = await bcrypt.compare(password, existingUser.password);
  if (!isMatched) {
    console.log(`password not matched`);

    req.session.loginData = {
      hasError: true, 
      message: "password not matched",
      email, 
      password 
    }

    req.session.save(function () {
      res.redirect("/login");
    });
    return;
  }

  req.session.user = { id: existingUser._id.toString(), email: existingUser.email };
  req.session.isAuthenticated = true;
  req.session.save(function (err) {
    if (err) {
      console.log("Save Error:", err);
      return next(err);
    }

    console.log("Session saved:", req.sessionID);
    res.redirect("/admin");

  });

});

router.get('/login', function (req, res) {
  let loginData = req.session.loginData;

  if (!loginData) {
    loginData = {
      hasError: false, 
      message: "", 
      email: "", 
      password:""
    }
  }
  req.session.loginData = null;
  res.render('login', { loginData });
});

router.get('/admin', isAuthenticated, isAdmin,function (req, res) {
  res.render('admin');
});


router.get('/profile', isAuthenticated, function (req, res) {
  res.render('profile');
});

router.post('/logout', function (req, res) {
  req.session.user = null;
  req.session.isAuthenticated = false;
  res.redirect("/");
});

module.exports = router;
