import jwt from "jsonwebtoken";
const generateToken = (userId, expiresIn = "7d") => {
    try {
        let token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn });
        return token;
    } catch (error) {
        console.error(error);
        throw error;
    }   
};

export default generateToken;