
// const signupModel = require("../models/signupModel");

// const signupController = async (req, res) => {
//     try {
//         const { name, email, password } = req.body;

//         if (!name || !email || !password) {
//             return res.status(400).send({ message: 'All fields are required' })
//         }

//         const existingUSer = await signupModel.findOne({ email })
//         if (existingUSer) {
//             return res.status(400).send({ message: 'Account already exists' })
//         }

//         const newUser = await new signupModel({
//             name,
//             email,
//             password
//         }).save();

//         res.status(201).send({
//             success: true,
//             message: "User registered successfully!",
//             user: { name: newUser.name, email: newUser.email }
//         });

//     } catch (error) {
//         console.log(error);
//         res.status(500).send({
//             success: false,
//             message: "Error in Registration",
//             error
//         });
//     }
// }

// const googleController = async (req, res) => {
//     try {
//     // 1. Get user info from frontend
//     const { uid, displayName, email, photoURL } = req.body;

//     if (!uid || !displayName || !email) {
//       return res.status(400).send({ message: 'Missing required Google user info' });
//     }

//     // 2. Check if user already exists by UID
//     let user = await User.findOne({ uid });

//     // 3. If user doesn't exist, create new
//     if (!user) {
//       user = await User.create({
//         uid,           // Firebase UID
//         name: displayName,
//         email,
//         photo: photoURL
//       });
//     }

//     // 4. Return success
//     res.status(200).send({
//       success: true,
//       message: 'User logged in via Google',
//       user
//     });

//   } catch (error) {
//     console.error("Google login error:", error);
//     res.status(500).send({ success: false, message: 'Server error', error });
//   }
// }




// // const signupController = async (req, res) => {
// //     try {
// //         console.log("1. Data reached backend:", req.body);

// //         const { name, email, password } = req.body;

// //         if (!name || !email || !password) {
// //             console.log("2. Validation failed: Missing fields");
// //             return res.status(400).send({ message: 'Missing fields' });
// //         }

// //         const existingUser = await signupModel.findOne({ email });
// //         if (existingUser) {
// //             console.log("3. User already exists in DB");
// //             return res.status(400).send({ message: 'Email taken' });
// //         }

// //         const newUser = await signupModel.create({ name, email, password });
// //         console.log("4. SUCCESS! Saved to DB:", newUser);

// //         res.status(201).send({ success: true, newUser });

// //     } catch (error) {
// //         console.log("ERROR OCCURRED:", error);
// //         res.status(500).send({ success: false, error: error.message });
// //     }
// // }
// module.exports = {signupController, googleController}


const signupModel = require("../models/signupModel");

// Email/Password signup
const signupController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).send({ success: false, message: 'All fields are required' });
    }

    const existingUser = await signupModel.findOne({ email });
    if (existingUser) {
      return res.status(400).send({ success: false, message: 'Account already exists' });
    }

    const newUser = await signupModel.create({ name, email, password });

    res.status(201).send({
      success: true,
      message: "User registered successfully!",
      user: { name: newUser.name, email: newUser.email, password: newUser.password }
    });

  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).send({
      success: false,
      message: "Error in registration",
      error
    });
  }
};

// Google login/signup
const googleController = async (req, res) => {
  try {
    const { uid, displayName, email, photoURL } = req.body;

    if (!uid || !displayName || !email) {
      return res.status(400).send({ success: false, message: 'Missing required Google user info' });
    }

    // Check if user already exists by UID
    let user = await signupModel.findOne({ uid });

    if (!user) {
      user = await signupModel.create({
        uid,
        name: displayName,
        email,
        photo: photoURL
      });
    }

    res.status(200).send({
      success: true,
      message: `Welcome ${displayName}`,
      user: {
        name: user.name,
        email: user.email,
        uid: user.uid,
        photo: user.photo
      }
    });

  } catch (error) {
    console.error("Google login error:", error);
    res.status(500).send({ success: false, message: 'Server error', error });
  }
};

module.exports = { signupController, googleController };
