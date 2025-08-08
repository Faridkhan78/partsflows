const dbconnect=require('./config/db')
const express = require('express')
const cors = require('cors');
 const userRoute  =  require('./Routes/userRoutes')
 const partRoutes = require('./Routes/partRoutes.js')
 require('dotenv').config()
const app = express()
app.use(cors());     

app.use(express.json())
app.use(express.urlencoded({extended:true}))
dbconnect()

app.use('/api/auth',userRoute)
app.use("/api/parts", partRoutes);

app.post('/api/auth', (req, res) => {
  const { name, email, password } = req.body;
  console.log('Received:', { name, email, password });
  res.json({ message: 'Registration successful' });
});



app.listen(process.env.PORT,()=>{
    console.log(`server is runing on port ${process.env.PORT}`)
});
