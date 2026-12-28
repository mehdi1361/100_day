const express = require('express');
const bcrypt = require("bcryptjs");

const db = require('../data/database');


const router = express.Router();

router.get('/', function (req, res) {
  res.render('welcome');
});

router.get('/signup', function (req, res) {
  res.render('signup');
});

router.get('/login', function (req, res) {
  res.render('login');
});

router.post('/signup', async function (req, res) {
  const { email, ["confirm-email"]: confirmEmail, password } = req.body;

  if (
    !email ||
    !confirmEmail ||
    !password ||
    password.trim() < 6 ||
    email !== confirmEmail ||
    !email.includes("@")
  ) {
    return res.redirect("/signup");
  }

  const existingUser = await db.getDb().collection("users").findOne({ email });

  if (existingUser) {
    console.log("user already exists!!!");
    return res.redirect("/signup");
  }
  const hashedPassword = await bcrypt.hash(password, 12);
  await db.getDb().collection("users").insertOne({
    email,
    password: hashedPassword
  });
  console.log("Incorrect data");
  res.redirect("/login");
});

router.post('/login', async function (req, res) {
  const { email, password } = req.body;
  const existingUser = await db.getDb().collection("users").findOne({ email });

  if (!existingUser) {
    console.log(`could not find any user with this email address: ${email}`);
    return res.redirect("/login");
  }

  const isMatched = await bcrypt.compare(password, existingUser.password);
  if (!isMatched) {
    console.log(`password not matched`);
    return res.redirect("/login");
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

router.get('/admin', function (req, res) {

  if (!Object.keys(req.session).includes("user") || !req.session.isAuthenticated) {
    return res.status(401).render("401");
  }
  res.render('admin');
});

router.post('/logout', function (req, res) { });

module.exports = router;
