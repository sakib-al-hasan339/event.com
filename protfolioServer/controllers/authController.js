// controllers/authController.js
const User = require('../modle/userSchema');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Register
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email already exists" });

    const newUser = new User({ name, email, password });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully",Register : newUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login
// const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
    
//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "Invalid credentials" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//     // JWT Token
//     const token = jwt.sign({ id: user._id }, 'your_jwt_secret', { expiresIn: '1d' });
//     console.log(user);
    
//     res.status(200).json({ message: "Login successful", token, user: user });

   

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };



// login 2
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({success : false, message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id },
      'your_jwt_secret',
      { expiresIn: '1d' }
    );

    // ✅ SET TOKEN IN COOKIE
    res.cookie('token', token, {
      httpOnly: true,      
      secure: false,       // production এ true
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000 // 1 day
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: user,
      token: token
    });

  } catch (err) {
    res.status(500).json({ success : false, message: 'login Filed' });
  }
};
//logout
let logout =  (req, res) => {
  try {
      res.clearCookie("token", {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
  });
    res.status(200).json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    console.log(error.message);
    
  }
}





module.exports = { register, login,logout };
