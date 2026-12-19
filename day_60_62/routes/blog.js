const express = require('express');
const router = express.Router();

const db = require("../data/database");

router.get("/", function (req, res) {
    res.redirect("/posts");
});

router.get("/posts", async function (req, res) {
    const [posts] = await db.query("SELECT p.id, p.title, p.summary, a.name from posts p  INNER JOIN authors as a where a.id = p.author_id;")
    console.log(posts);
    res.render("posts-list", {posts});
});

router.post("/posts", async function (req, res) {
    const data = [
        req.body.title,
        req.body.summary, 
        req.body.content, 
        req.body.author
    ]
    await db.query("insert into posts (title, summary, body, author_id) values (?)", [data]);
    res.redirect("/posts");
})


router.get("/new-post", async function (req, res) {
    const [ authors] = await db.query("select * from authors;");
    res.render("create-post", { authors });
});

module.exports = router;