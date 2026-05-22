import jwt from 'jsonwebtoken';

const generateToken = (res, userId) => {
    // Generate the token
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
    return token;
};

export default generateToken;