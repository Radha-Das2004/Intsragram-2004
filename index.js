const express = require('express');
const app = express();
const path = require('path');
const port = 3000;


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.use(express.static(path.join(__dirname, 'public')));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.get('/', (req, res) => {
  res.render('home.ejs');
});

app.get("/ig/:username", (req, res) => {
     let {username} = req.params;
     const instaData = require("./data.json");
     const data = instaData[username];
     res.render("instagram.ejs", {data}); 
});