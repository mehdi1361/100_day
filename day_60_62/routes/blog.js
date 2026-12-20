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

router.get("/posts/new", async function (req, res) {
    const [ authors] = await db.query("select * from authors;");
    res.render("create-post", { authors });
});
 
router.get("/posts/:id", async function (req, res) {
    const id = req.params.id;
    const [rows ] = await db.query("select * from posts where id=? limit 1", [id]);
    res.render("post-detail", {post: rows[0] ?? null});

});

router.post("/posts/:id", async function (req, res) {
    const id = req.params.id;
    const { title, summary, content } = req.body;
    await db.query(
        "update posts set title=?, summary=? body=? where id=?", 
        [title, summary, content, id]
    );
    res.redirect("/posts");

});

router.get("/posts/:id/edit", async function(req, res) {
    const id = req.params.id;
    const [rows ] = await db.query("select * from posts where id=? limit 1", [id]);
    res.render("update-post", {post: rows[0] ?? null});

})

router.get("/posts/:id", async function (req, res) {
    const id = req.params.id;
    const [rows ] = await db.query("select * from posts where id=? limit 1", [id]);
    res.render("post-detail", {post: rows[0] ?? null});

})

router.post("/posts/delete", async function(req, resp) {
    const id = req.body.id;
    await db.query("delete from posts where id = ? ", [id]);
    resp.redirect("/posts");

})

module.exports = router;