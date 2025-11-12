const express= require("express");
const verifyToken= require("../middleware/authMiddleware");
const authorizeRoles= require("../middleware/roleMiddleware");
const router= express.Router();

//only admin can acess this router
router.get("/admin",verifyToken,authorizeRoles("admin"), (req,res) =>{
    res.json({message: "Welocme Adminnnn"});

});


// both admin and manger can acess this router
router.get("/manager",verifyToken,authorizeRoles("admin", "manager"), (req,res)=>{
    res.json({message: "Welcome Manager"});
});



// all can acess this router
router.get("/user",verifyToken, authorizeRoles("admin", "manager", "user"),  (req,res)=>{
    res.json({message: "Welcome USer"})
});



module.exports= router;
