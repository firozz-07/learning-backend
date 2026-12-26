const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;
app.use(express.static(path.join(__dirname,'public')))
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.set('view engine','ejs')
app.get('/',(req,res)=>{
  res.render("index.ejs")
})
app.get('/profile/:username/:age',(req,res)=>{
  res.send(`welcome, ${req.params.username} your age is ${req.params.age}`);
})
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
