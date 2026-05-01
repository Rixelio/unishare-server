import User from "./Users.model.js";
import jwt from "jsonwebtoken";

export async function CreateUser(req, res) {
    try {
        const { name = null, email = null, photo = null } = req.body;

        if (!email) return res.status(400).json({ message: "Email is required" });

        const user = await User.findOne({ email });
        if (user) return res.status(200).json({ message: "User already exists!" });

        const newUser = new User({ name, email, photo });
        await newUser.save();
        res.status(201).json({ message: "User created successfully!", newUser });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
}

export async function GetUser(req, res) {
    try {
        const { email } = req.params;
        if (!email) return res.status(400).json({ message: "Email is required" });
        const user = await User.findOne({ email }); // .select('email role name'); 
        res.status(200).json({ user_info: user });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
}


export async function SetContribution( contribution_type , material_id , email) {
    try{
        await User.updateOne(
            {email} ,
            {
                $push : {[`contribution.${contribution_type.toLowerCase()}`] : material_id }
            }
        );
        return true ;
    } catch (err) {
        console.log("error while setting contribution : ",err);
        throw err ;
    }
}


export async function RemoveContribution(contribution_type, material_id, email) {
    try {
        await User.updateOne(
            { email },
            {
                $pull: { [`contribution.${contribution_type.toLowerCase()}`]: material_id }
            }
        );
        return true;
    } catch (err) {
        console.log("Error while removing contribution:", err);
        throw err;
    }
}


export async function GenerateToken(req, res) {
    const user = req.body;
    const token = jwt.sign(user, process.env.TOKEN_SECRET, { expiresIn: '1hr' });
    res.cookie('token', token, {
        httpOnly: true,
        secure: true,
        sameSite: 'none'
    })
        .status(200)
        .send({ success: true });
}

export async function LogOut(req, res) {
    res.clearCookie('token', {
        httpOnly:true,
        maxAge: 0,
        sameSite: 'none',
        secure: true
    })
        .status(200)
        .send({ success: "Cookie cleared" });
}

// Delete user
// Update user
// Rank show for contribuion