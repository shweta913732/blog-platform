const router = require("express").Router();
const Post = require("../models/Post");

router.post("/", async (req, res) => {

    const post = new Post(req.body);

    await post.save();

    res.json(post);
});

router.get("/", async (req, res) => {

    const posts = await Post.find();

    res.json(posts);
});

router.put("/:id", async (req, res) => {

    await Post.findByIdAndUpdate(req.params.id, req.body);

    res.json({ message: "Post Updated" });
});

router.delete("/:id", async (req, res) => {

    await Post.findByIdAndDelete(req.params.id);

    res.json({ message: "Post Deleted" });
});

module.exports = router;