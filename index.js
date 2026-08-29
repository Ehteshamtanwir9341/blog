// PART-1
const express = require("express");
const app = express();
const PORT = process.env.PORT || 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

// PART-2
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

// PART-3
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
    {
        id: uuidv4(),
        username: "jack",
        content: "I love starting my mornings with a peaceful walk. Fresh air, singing birds, and beautiful sunshine inspire me every day."
    },
    {
        id: uuidv4(),
        username: "martin",
        content: "I am a kind and hardworking person who enjoys learning new things every day."
    },
    {
        id: uuidv4(),
        username: "holland",
        content: "Today was a wonderful day for me. Every challenge teaches me something valuable."
    }
];

// =================== ROUTES ===================

//1
app.get("/", (req, res) => {
    res.send("Hello World");
});

//2
// Show all posts
app.get("/posts", (req, res) => {
    res.render("index", { posts });
});

// 3
// Form to create a new post
app.get("/posts/new", (req, res) => {
    res.render("new");
});

// 4
// Show a single post
app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => p.id === id);

    res.render("show", { post });
});

// 5
// Create a post
app.post("/posts", (req, res) => {
    let { username, content } = req.body;

    posts.push({
        id: uuidv4(),
        username,
        content
    });

    res.redirect("/posts");
});

// 6
// Form to edit a post
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;

    let post = posts.find((p) => p.id === id);

    res.render("edit", { post });
});

// 7
// Update a post
app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let { content } = req.body;

    let post = posts.find((p) => p.id === id);

    post.content = content;

    res.redirect("/posts");
});

// 8
// Delete a post
app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;

    posts = posts.filter((p) => p.id !== id);

    res.redirect("/posts");
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});