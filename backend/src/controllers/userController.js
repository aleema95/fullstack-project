import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken"

const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if(!username || !email || !password) return res.status(400).json({ message: "All fields are required"});

        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            return res.status(400).json({ message: "User already exists! "});
        }

        const user = await User.create({
            username,
            email: email.toLowerCase(),
            password,
            loggedIn: false
        });

        res.status(200).json({
            message: "User registered",
            user: { id: user._id, email: user.email, username: user.username}
        });
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
}

const userLogin = async (req, res) => {

    const {username, password} = req.body

    const userMatch = await User.findOne({username: username})

    if(!userMatch) return res.status(404).json({
        message: "User does not exist"
    })

    const passwordMatch = await userMatch.comparePassword(password)

    if(!passwordMatch) return res.status(400).json({
        message: "Incorrect Password!"
    })

    try {
        jwt.sign({ id: userMatch._id ,username}, 'secretkey', (err, token) => {
            res.json({
                token
            })

        });

    } catch (error) {
        console.error(error)
    }
}


const userInfo = async (req, res) => {
    jwt.verify(req.token, 'secretkey', (err, authData) => {
        if(err) {
            res.status(403).json({
                message: err
            })
        } else {
            res.json({
                authData
            })
        }
    })
}

export {
    registerUser,
    userLogin,
    userInfo
}