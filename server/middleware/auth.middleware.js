
import jwt from "jsonwebtoken";

const isAuth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const bearerToken = authHeader?.startsWith("Bearer ")
            ? authHeader.slice(7).trim()
            : null;
        const token = req.cookies?.token || bearerToken;
        if (!token) {
            return res.status(401).json({
                message: "Unauthorized: Token missing"
            });
        }
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        req.userId = decoded.id;

        next();

    } catch (error) {
        console.error("Authentication error:", error.message);

        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};
export default isAuth;