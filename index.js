import express from "express";
import methodOverride from "method-override";
const port = 3000;

const app = express();

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(methodOverride("_method"));

const posts = [];

app.get("/", (req, res) => {
  //   console.log({ posts });
  res.render("index.ejs", { posts });
});

app.get("/write", (req, res) => {
  res.render("write.ejs");
});

app.post("/write", (req, res) => {
  const title = req.body.title;
  const blog = req.body.blog;
  posts.push({ title: title, blog: blog });
  res.redirect("/");
});
app.get("/post/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts[id];
  res.render("post.ejs", { post, id });
});

app.get("/post/:id/edit", (req, res) => {
  const id = Number(req.params.id);
  const post = posts[id];
  res.render("write.ejs", { post, id });
});
app.put("/post/:id", (req, res) => {
  const id = Number(req.params.id);
  posts[id].title = req.body.title;
  posts[id].blog = req.body.blog;
  res.redirect("/post/" + id);
});
app.delete("/post/:id", (req, res) => {
  const id = Number(req.params.id);
  posts.splice(id, 1);
  res.redirect("/");
});

app.listen(port, () => {
  console.log("Listening");
});
