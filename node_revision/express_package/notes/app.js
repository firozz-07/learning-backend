const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();

app.set("view engine", "ejs");

const PORT = 3000;
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  fs.readdir(`./files`, (err, files) => {
    res.render("index", { files: files });
  });
});
app.get("/file/:filename", (req, res)=>{
  fs.readFile(`./files/${req.params.filename}`,'utf-8',(err,fileData)=>{
    res.render('show',{filename:req.params.filename,fileData:fileData})
  })
})
app.post('/delete/:noteName',(req,res)=>{
fs.unlink(`./files/${req.params.noteName}`,(err)=>{
  res.redirect('/')
})
})

app.post("/create", (req, res) => {
  if((req.body.title.length>0)){
  fs.writeFile(
    `./files/${req.body.title.split(" ").join("")}.txt`,
    req.body.description,
    (err) => {
      res.redirect("/");
    },
  );
}else{
  res.redirect("/error");
}
});
app.get('/edit/:filename',(req,res)=>{
  res.render('edit',{filename:req.params.filename})
})
app.post('/edit',(req,res)=>{
  fs.rename(`./files/${req.body.previous}`,`./files/${req.body.new_name}.txt`,(err)=>{
 res.redirect('/')
  })
 
})
app.get('/error',(req,res)=>{
  res.render('error')
})

app.listen(3000, (req, res) => {
  console.log(`Server running on http://localhost:${PORT}`);
});
