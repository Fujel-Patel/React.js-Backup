import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
    let token = req.cookie.token;
    if (!token) {
        const authHeader = req.header("Authorization");
        if (!authHeader) {
            return res.status(401).json({
                success: false,
                error: "Access denied! No Token provided"
            });
        }
        if (authHeader.startWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                error: "Invalid token format"
            });
        }
        token = authHeader.split(" ")[1]
    }
    try {
        const decoded = jwt.verify(token ,process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch (error) {
        console.log("unAuthorized user", error);
        res.status(500).json({
            success: false,
            error: "UnAuthorized user"
        })
    }
}

// const authMiddleware = async (req, res, next) => {
//     // Check for token in cookies first
//     let token = req.cookies.token;

//     // If no token in cookies, check Authorization header
//     if (!token) {
//         const authHeader = req.header("Authorization");
//         if (!authHeader) {
//             return res.status(401).json({ success: false, message: "Access denied! No token provided" });
//         }

//         if (!authHeader.startsWith("Bearer ")) {
//             return res.status(401).json({ success: false, message: "Invalid token format" });
//         }

//         token = authHeader.split(" ")[1];
//     }

//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         req.user = decoded;
//         next();
//     } catch (error) {
//         return res.status(401).json({
//             success: false,
//             message: "Invalid or expired token"
//         });
//     }
// };

export default authMiddleware;
