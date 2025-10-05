
const express = require('express');
const cors = require('cors');
const productRouter = require('./Routes/productsRouter');
require ('dotenv').config({path: './config.env'});

const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(express.json());
// app.get('/', (request, response)=>{
    // response.send("hello world").json();
    // response.status(200);
    // response.json({text:'hello'});
// })
app.use("/products", productRouter);

app.listen(port, ()=>{
    console.log(`Server is running at ${port} of localhost`);
})

