const fs=require('fs');
fs.writeFile("hii.txt","i am sherrrr",(err)=>{
  if(err) console.log("kya huiii");
  else{
    console.log("donee!!");
  }
})