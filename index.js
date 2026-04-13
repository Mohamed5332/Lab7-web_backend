const express = require("express");
const app = express();

app.use(express.json());
const cors = require("cors");
app.use(cors());

let posts = [];
let post_id_counter = 1;

app.get("/", (req, res) => {
    res.send("Hello Express");
});

app.get("/posts", (req, res) => {
    res.json(posts);
});

app.post("/posts", (req, res) => {
    let id = post_id_counter++;
    let content = req.body.content;
    let post = { "id": id, "content": content, "comments": [] };
    posts.push(post);
    res.send("Your post is being uploaded successfully");
});

app.put("/posts/:id", (req, res) => {
    let id = req.params.id;
    let new_content = req.body.content;
    let original_post = posts.find(element => element.id == id);
    if (original_post) {
        original_post.content = new_content;
        res.status(201).json({ "message": "The post being updated successfuly" });
    }
    else {
        res.status(404).json({ "Error message": "This post is not exist" });
    }
});

app.delete("/posts/:id", (req, res) => {
    let id = Number(req.params.id);
    let index = posts.findIndex(element => element.id === id);
    if (index === -1) {
        res.status(404).json({ "Message": "This post is not exist" });
    }
    else {
        posts.splice(index, 1);
        res.status(200).json({ "message": "Post deleted successfully" });
    }
});

app.get("/posts/:id/comments", (req, res) => {
    let id = Number(req.params.id);
    let original_post = posts.find(element => element.id == id);
    if (original_post) {
        res.status(200).json(original_post.comments);
    }
    else {
        res.status(404).json({ "Message": "This post is not exist" });
    }
});

app.post("/posts/:id/comments", (req, res) => {
    let id = Number(req.params.id);
    let comment = req.body.comment;
    let original_post = posts.find(element => element.id == id);
    if (original_post) {
        original_post.comments.push(comment);
        res.status(200).json({ "Message": "Comment added successfuly" });
    }
    else {
        res.status(404).json({ "Message": "post is not exist" });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});