import mongoose from'mongoose'
import express from 'express'
import model from './models/model.js'
let a=await mongoose.connect("mongodb://localhost:27017/")
const app=express()
const port=4000
const x= new model({
    name:"laptop",
    price:45000
})
x.save()
app.get("/",(req,res)=>{
    res.send("hello")
})
app.get("/about",(req,res)=>{
res.send("heii")
})
app.listen(port)