const express = require('express');
const app = express();
const port = 3080;
const path = require('path');

app.use(express.urlencoded({ extended: true }));

// set EJS as view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// serve static files
app.use(express.static(path.join(__dirname, "public")));

// sample data
let posts = [
    {   id: "1a",
         username: "John", 
        content: 25 },
        
    {   id: "2a",
        username: "Jane", 
        content: 30 },

    {  id: "3a",
        username: "Doe",
        content: 22 }
];
app.get("/", (req, res) => {
    res.send("hello ");
});

app.get("/posts", (req, res) => {
    res.render("index.ejs" , {posts});
});

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/posts", (req, res) => {
   let { username, content } = req.body;
   posts.push({ username, content });
   res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    console.log(id);
    res.send("request working");
});
    

app.listen(port, () => {
    console.log(`listening to port ${port}`);
});
