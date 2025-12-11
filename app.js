const express = require("express");
const dbconnect = require("./config");
const ModelUser = require("./model");
const app = express();
const router =express.Router();
//CREATE
router.post('/', async (req, res)=>{
    const body=req.body;
    const respuesta=await ModelUser.create(body)
    res.send(respuesta)
})
//Consultar
router.get('/', async (req, res)=>{
    const respuesta=await ModelUser.find({})
    res.send(respuesta)
})
//Consultar id
router.get('/:id', async (req, res)=>{
    const id = req.params.id;
    const respuesta=await ModelUser.findById({_id:id})
    res.send(respuesta)
})
//Actualizar ID
router.put('/:id', async (req, res)=>{
    const body=req.body;
    const id = req.params.id;
    const respuesta=await ModelUser.findByIdAndUpdate({_id:id},body)
    res.send(respuesta)
})
//Delete ID
router.delete('/:id', async (req, res)=>{
    const id = req.params.id;
    const respuesta=await ModelUser.deleteOne({_id:id})
    res.send(respuesta)
})
//Inicio de sesión
router.post('/login', async (req, res)=>{
    const nomuser= req.body.nomuser;
    const pass=req.body.password;
    const user=await ModelUser.findOne({nomuser:nomuser});
    if (user.password===pass){
        return res.send("Inicio de sesión exitoso");
    }
    else {
        return res.send("Usuario o contraseña incorrectos");
    }
})


app.use(express.json());
app.use(router);
app.listen(3005,()=>{
    console.log("El servidor está en el puerto 3005")
})
dbconnect();