const express=require('express');
const app=express();
const dotenv=require('dotenv');
const path=require('path');
const connectDatabase=require('./Config/ConnectDatabase');
const cors=require('cors');
dotenv.config({path:path.join(__dirname,'config','config.env')});



const Products=require('./Routes/Product');
const Orders=require('./Routes/Order');

connectDatabase();
app.use(express.json()); 
// app.use(cors());




app.use(cors({
  origin: [
    "https://73f651rv-5173.inc1.devtunnels.ms", // frontend tunnel
    "http://localhost:5173"                     // local frontend
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));




app.use('/api/v1',Products);
app.use('/api/v1',Orders);

app.listen(process.env.PORT ,()=>{
    console.log(`server in  port ${process.env.PORT} in ${process.env.NODE_ENV} `)
});



