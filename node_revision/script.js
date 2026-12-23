let arr=[1,2,3,4];
arr.forEach(element => {
  console.log(element+" hhjj")
});
let a=arr.filter(ele=>ele>2);
console.log(a);
let std={
name:"firoz",
marks:90,
surname:"pathan"
}
let ans = std.filter((ele) => ele.marks > 20);
console.log(ans);