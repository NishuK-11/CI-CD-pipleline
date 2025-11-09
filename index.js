import express from 'express'
const app = express();
app.get('/',(req,res)=>{
    res.send("hii");
})
app.listen(3000,()=>{
    console.log("running server at localhost 3000");
})