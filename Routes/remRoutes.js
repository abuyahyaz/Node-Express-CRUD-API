const express =  require('express');
const remController = require('../Controllers/remController');
const router = express.Router();

router.get("/",remController.findAll);
router.get("/:id",remController.getById);
router.post("/create",remController.CreateRem);
router.put("/update/:id",remController.UpdateRem);
router.put("/status/:id",remController.updateStatus);
router.delete("/:id",remController.deleteRem);
router.post("/sendsms/:id",remController.sendSMS);
module.exports = router;