// const express=require('express');

// const app=express();

// const port=5000;

// // middle wares
// const firsthandler=((req,res,next)=>{
//     if(10>20){
//         next();
//     }
//     else{
//          console.log("you are not allowed");
//     }
// })

// const secondhandler=((req,res,next)=>{
//     if(10<20){
//         next();
//     }
//      else{
//         console.log("you are not allowed");
//     }
// })

// const thirdhandler=((req,res,next)=>{
//     if(10>20){
//         next();
//     }
//      else{
//         console.log("you are not allowed");
//     }
// })
// app.get('/home',firsthandler,(req,res)=>{
//     res.send("home");
// })

// app.get('/about',secondhandler,(req,res)=>{
//     res.send("about");
// })

// app.get('/user/121',thirdhandler,(req,res)=>{
//     res.send("121");
// })

// app.listen(port,()=>{
//     console.log("server started ");
// })