require('dotenv').config()
const express=require('express')
const app=express()
const port=3000
app.get('/',(req,res)=>{
    res.send("hlo Parteek")
})
app.get('/youtube',(req,res)=>{
    res.send("<h1>open youtube<h1>")
})
app.listen(process.env.PORT,()=>{
    console.log(`listening on port ${port}`)
})