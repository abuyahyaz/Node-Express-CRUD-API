const express =  require('express');
require('dotenv').config();
const app =  express(); //this is new server isntance
const remRoutes = require('./Routes/remRoutes');

app.use(express.json()); //middleware
app.use("/remittance", remRoutes);

const _port = process.env.PORT;

app.listen(_port,()=>{
    console.log(`server started on port ${_port}`);
});
