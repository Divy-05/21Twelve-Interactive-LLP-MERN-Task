import User from '../models/userModel.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// generate token
const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

const SignUp = async (req, res) => {
    const { full_name, email, phoneNumber, password } = req.body;

    if (!full_name || !email || !phoneNumber || !password)
        return res.status(400).json({ message: 'All fields are required' });

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phoneRegex = /^[0-9]{10}$/;
    if (!emailRegex.test(email)) return res.status(400).json({ message: 'Invalid email format' });
    if (!phoneRegex.test(phoneNumber)) return res.status(400).json({ message: 'Invalid phone number format' });
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });

    try {
        const userExists = await User.findOne({ $or: [{ email }, { phoneNumber }] });
        if (userExists) return res.status(400).json({ message: 'User already exists with this email/phone number' });

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            full_name,
            email,
            phoneNumber,
            password: hashedPassword
        });

        res.status(201).json({
            _id: user._id,
            full_name: user.full_name,
            email: user.email,
            phoneNumber: user.phoneNumber,
            token: generateToken(user._id)
        });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ message: 'Error registering user' });
    }
};

const Login = async (req, res) => {
    const { emailOrPhone, password } = req.body;

    if (!emailOrPhone || !password) return res.status(400).json({ message: 'All fields are required' });

    try {
        const user = await User.findOne({
        $or: [{ email: emailOrPhone }, { phoneNumber: emailOrPhone }]
        });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

        res.json({
            _id: user._id,
            full_name: user.full_name,
            email: user.email,
            phoneNumber: user.phoneNumber,
            token: generateToken(user._id)
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Error logging in' });
    }
};

export {
    SignUp,
    Login
}