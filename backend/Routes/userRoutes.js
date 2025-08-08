const express = require("express");
const upload = require("../middleware/cloudinaryUpload");
const {
  register,
  login,
  getProfile,
  updateProfileWithAvatar
} = require("../controllers/Authcontroller");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/getprofile", authMiddleware, getProfile);
router.put("/updateProfileWithAvatar", authMiddleware, upload.single("avatar") ,updateProfileWithAvatar);

module.exports = router;
