
const express=require('express');
const connectDB = require('./config/db');
const dotenv=require('dotenv');
const employeeRoutes=require('./routes/employeeRoutes')

dotenv.config();

const app=express();

connectDB(); //connect database
app.use(express.json())

const PORT=process.env.PORT||5000;
 



app.use('/employees',employeeRoutes);







app.listen(PORT,()=>{
    console.log("server started");
})