import jwt from 'jsonwebtoken';

/**
 * 
 * @param {import('express').Request & {user?: import('../types/AuthUser.js').AuthUser}} req 
 * @param {import('express').Response} res 
 * @param {import('express').NextFunction} next 
 */
function authMiddleware(req, res, next) {
    const authHeader = req.header('authorization');

    if (!authHeader) {
        return res.status(401).json({ message: 'Missing Authorization header' });
    }

    // Authorization: Bearer <token>
    const [type, token] = authHeader.split(' ');

    if (type !== 'Bearer' || !token) {
        return res.status(401).json({ message: 'Invalid authorization format' });
    }

    try {
        const decoded = jwt.verify(token, 'secret');

        // gán user vào req
        req.user = {
            // @ts-ignore
            id: decoded.id,
            // @ts-ignore
            username: decoded.username
        };

        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
}
    
    


export default authMiddleware;