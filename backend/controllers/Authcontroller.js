const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const createToken = require("../utility/genrateToken");

const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    if (!name || !email || !password) {
      res.status(400).json({
        message: "All field are required",
      });
    }
    const userExist = await User.findOne({ email });

    if (userExist) {
      res.status(400).json({
        message: "user is already exist",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
    });

    const token = createToken(user._id);

    await user.save();
    res.status(200).json({
      message: "Registeration Successfully",
      user,
      token,
    });
  } catch (error) {
    console.log("error", error);
  }
};
const login = async (req, res) => {
  
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      res.status(400).json({
        message: "all fields are required",
      });
    }
    const userexist = await User.findOne({email});

    if (!userexist) {
      res.status(400).json({
        message: "email and password invalid",
      });
    }

    const checkPassword = await bcrypt.compare(password, userexist.password);

    if (!checkPassword) {
      res.status(400).json({
        message: "email and password invalid",
      });
    }
    const token = createToken(userexist._id);
    res.status(200).json({
      message: "user login successfully",
      token,
    });
  } catch (error) {
    console.log("error", error);
  }
};

const getProfile = async (req, res) => {
   try {
     const userId = req.user._id;
     const user = await User.findById(userId).select("-password"); // exclude password
     if (!user) {
       return res.status(404).json({ message: "User not found" });
     }
     res.status(200).json({
       message: "Profile fetched successfully",
       user,
     });
   } catch (error) {
    console.log("error", error);
    res.status(500).json({ message: "Server error" });
   }
};
const updateProfileWithAvatar = async (req, res) => {
  try {
    const userId = req.user._id;
    const { name, phone, password } = req.body;
    const avatarFile = req.file;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (avatarFile) {
      user.avatar = avatarFile.path; // this is the Cloudinary URL
    }

    if (password) {
      user.password = await bcrypt.hash(password,10);
    }

    await user.save();

    res.status(200).json({
      message: "Profile updated successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar, // Cloudinary image URL
        phone: user.phone,
      },
    });
  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { register, login, getProfile,updateProfileWithAvatar };
