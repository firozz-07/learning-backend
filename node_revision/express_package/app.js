const express=require('express');
const app=express();
app.get('/',(req,res)=>{
  res.send("sherrrr");
})
app.listen(3000);