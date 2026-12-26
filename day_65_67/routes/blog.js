const express = require('express');
const db = require("../data/database");
const mongodb = require("mongodb");

const ObjectId = mongodb.ObjectId;

const router = express.Router();

router.get('/', function (req, res) {
  res.redirect('/posts');
});

router.get('/posts', async function (req, res) {
  const posts = await db.getDb().collection("posts").find().toArray();
  res.render('posts-list', { posts });
});

router.post("/posts", async function (req, res) {
  const authorId = new ObjectId(req.body.author);
  const author = await db.getDb().collection("authors").findOne({ _id: authorId });
  const newPost = {
    title: req.body.title,
    summary: req.body.summary,
    content: req.body.content,
    date: new Date(),
    author: {
      _id: authorId,
      name: author.name,
      email: author.email
    }
  };

  const result = await db.getDb().collection("posts").insertOne(newPost);
  console.log(result);
  res.redirect("/posts");
})

router.get('/posts/new', async function (req, res) {
  const authors = await db.getDb().collection("authors").find().toArray();
  res.render('create-post', { authors });
});

router.post("/posts/:id/edit", async function (req, res, next) {
  let postId = req.params.id;

  try {
    postId = new ObjectId(req.params.id);
  } catch (error) {
    return next(error);
  }
  await db
    .getDb()
    .collection("posts")
    .updateOne({ _id: postId }, {
      $set: {
        title: req.body.title,
        summary: req.body.summary,
        content: req.body.content
      }
    });

  res.redirect("/posts");

});

router.get("/posts/:id/edit", async function (req, res) {
  const postId = new ObjectId(req.params.id);
  const post = await db
    .getDb()
    .collection("posts")
    .findOne({ _id: postId });

  if (!post) {
    return res.status(404).render("404");
  }

  res.render("update-post", { post });
});


router.post("/posts/:id/delete", async function (req, res) {
  const postId = new ObjectId(req.params.id);
  await db
    .getDb()
    .collection("posts")
    .deleteOne({ _id: postId });

  res.redirect("/posts");

});

router.get("/posts/:id", async function (req, res, next) {
  let postId = req.params.id;

  try {
    postId = new ObjectId(req.params.id);
  } catch (error) {
    return next(error)
  }
  const post = await db
    .getDb()
    .collection("posts")
    .findOne({ _id: postId }, { summary: 0 });

  if (!post) {
    return res.status(404).render("404");
  }

  post.humanReadable = post.date.toLocaleString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  res.render("post-detail", { post });

})


module.exports = router;