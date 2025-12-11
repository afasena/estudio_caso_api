const mongoose = require('mongoose');
const dbconnect =()=>{
    mongoose.set('strictQuery', true)
    mongoose.connect("mongodb://localhost:27017/caso")
    .then((success)=>console.log("Conexión exitosa"))
    .catch((err)=>console.log(err.message));
}
module.exports=dbconnect;