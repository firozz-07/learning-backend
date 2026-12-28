const express=require('express')
const path=require('path')
const fs=require('fs')
const app=express()

app.set('view engine','ejs')
app.use(express.static(path.join(__dirname,"public")))
app.use(express.json())


const PORT=3000


app.get('/',(req,res)=>{
  fs.readdir(`./files`,(err,files)=>{
  res.render("index",{files:files})
  })
  
})
app.post("/create",(req,res)=>{
  console.log(req.body);
})


app.listen(3000,(req,res)=>{
 console.log(`Server running on http://localhost:${PORT}`);})