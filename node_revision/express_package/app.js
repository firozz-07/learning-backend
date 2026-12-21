const express=require('express');
const app=express();
app.get('/',(req,res)=>{
  res.send("welcome to the page");
})
app.get('/login',(req,res)=>{
  res.send("login to your account");
  res.send("<button> login </button>");
})
app.listen(3000);