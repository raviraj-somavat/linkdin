import jwt from "jsonwebtoken";
const generateToken = (userId) => {
    try {
        let token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "1d" });
        return token;
    } catch (error) {
        console.error(error);
        throw error;
    }   
};

export default generateToken;