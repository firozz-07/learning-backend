const express=require('express')
const path=require('path')
const fs=require('fs')
const app=express()

app.set('view engine','ejs')



const PORT=3000
app.use(express.static(path.join(__dirname,"public")))
app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.get('/',(req,res)=>{
  fs.readdir(`./files`,(err,files)=>{
  res.render("index",{files:files})
  })
  
})
app.post("/create",(req,res)=>{
  fs.writeFile(`./files/${req.body.title.split(" ").join("")}.txt`,req.body.description,(err)=>{
  res.redirect("/")
  })

})


app.listen(3000,(req,res)=>{
 console.log(`Server running on http://localhost:${PORT}`);})