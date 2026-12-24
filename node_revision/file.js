const fs=require('fs');
fs.writeFile("hii.txt","kat jao ge mit jao ge",(err)=>{
  if(err) console.log("kya huiii");
  else{
    console.log("donee!!");
  }
})

fs.appendFile("hii.txt"," ho jaye gaa ant",(err)=>{
  if(err) console.log("kya cheda ");
  else{
    console.log("waah modi ji  waahh!!")
  }
})