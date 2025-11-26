const jwt = require('jsonwebtoken')
const privateKey = require('../auth/private_key') // Assuming this file exports the secret key string

/**
 * Middleware function to verify JWT authentication token.
 * * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @param {function} next - Express next function
 * @returns {object} - Returns an error response or proceeds to the next middleware/route
 */
module.exports = (req, res, next) => {
    // 1. Check if the Authorization header is present
    const authorizationHeader = req.headers.authorization;

    if (!authorizationHeader) {
        const message = `You must provide an authentication token in the Authorization header.`;
        // 401 Unauthorized
        return res.status(401).json({ message });
    }

    // 2. Extract the token from the "Bearer <token>" format
    // Split the header value (e.g., "Bearer eyJhbGciOiJIUzI1NiI...")
    const parts = authorizationHeader.split(' ');
    
    // Check if the format is correct (must have two parts: "Bearer" and "token")
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
        const message = `Malformed Authorization header. Expected format: 'Bearer <token>'.`;
        return res.status(401).json({ message });
    }

    const token = parts[1];

    // 3. Verify the token using the secret key
    jwt.verify(token, privateKey, (error, decodedToken) => {
        if (error) {
            // Token is invalid (e.g., expired, corrupted, wrong signature)
            const message = `The user is not authorized. Invalid token.`;
            // 403 Forbidden (Client provided a token, but it was rejected)
            return res.status(403).json({ message, error: error.message });
        }

        // Token is valid!
        // The decodedToken contains the payload (e.g., user ID, roles) that was
        // originally encoded when the token was created.
        
        // You can attach the decoded information to the request object if needed
        // For example: req.user = decodedToken;

        // 4. Proceed to the next middleware or the route handler
        next();
    });
};