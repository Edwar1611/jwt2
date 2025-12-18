const express = require("express"); 
const router = express.Router(); 
const {usuarios,usuariosPorID,eliminarUsuario,actualizarUsuario} = require("../controllers/user.controller"); 

const auth=require("../middleware/auth.middleware");

router.get("/usuarios",auth, usuarios);
router.get("/usuarios/:id",auth, usuariosPorID);
router.delete("/:id", eliminarUsuario);
router.put("/:id", actualizarUsuario);
module.exports = router;