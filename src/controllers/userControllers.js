const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const { generateToken } = require('../config/generateToken');

const registerUser = asyncHandler(async (req,res) => {
        const {name,email,password,pic} = req.body;
        if(!name || !email || !password) {
            // res.status(400)
            // throw new Error("Please enter all fields")
                            return res.status(400).json({message: "Please enter all fields"}, {status:400});

          }
const userExists = await User.findOne({email});
 if(userExists) {
            // res.status(400)
            // throw new Error("User already Exists!")
                    return res.status(400).json({message: "User already Exists!"}, {status:400});

        }

const user = await User.create({
    name,
    email,
    password,
    pic,
})

if(user) {
return res.status(201).json({
    _id:user.id,
    name:user.name,
    email:user.email,
    pic:user.pic,
    token: generateToken(user._id),
})
} else {
    res.status(500)
    throw new Error("Failed to create User")
}

})


const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
console.log(`the email is ${email}`)
console.log(`the email is ${password}`)
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      pic: user.pic,
      token: generateToken(user._id),
    });
  } else {
    // res.status(401);
    // throw new Error("Invalid Email or Password");
    return res.status(401).json({message: "Invalid Email or Password!"}, {status:401});
  }
});



module.exports = {registerUser,authUser}