const { User } = require('../db/sequelize')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const privateKey = require('../auth/private_key')

module.exports = (app) => {
    app.post('/api/login', (req, res) => {
        // 1. Find the user by username
        User.findOne({ where: { username: req.body.username } })
            .then(user => {
                // Handle case: User not found
                if (!user) {
                    const message = `Login failed. User not found.`;
                    // 401 Unauthorized is appropriate for failed login attempts
                    return res.status(401).json({ message });
                }

                // 2. Compare the provided password with the hashed password in the database
                bcrypt.compare(req.body.password, user.password)
                    .then(isPasswordValid => {
                        // Handle case: Invalid password
                        if (!isPasswordValid) {
                            const message = `Login failed. Invalid password.`;
                            // 401 Unauthorized
                            return res.status(401).json({ message });
                        }

                        // Handle case: Login successful (Password is valid)

                        // 3. Generate JWT
                        const token = jwt.sign(
                            { userId: user.id }, // Payload data
                            privateKey,           // Secret key
                            { expiresIn: '24h' }  // Token expiration time
                        );

                        // 4. Send success response with token
                        const message = `User ${user.username} has logged in successfully.`;
                        // 200 OK
                        res.json({ message, data: { userId: user.id, username: user.username }, token });
                    })
                    .catch(error => {
                        // Catch errors during password comparison (e.g., bcrypt failure)
                        console.error('Bcrypt comparison error:', error);
                        const message = `Login failed due to a server error during password validation.`;
                        res.status(500).json({ message, error: error.message });
                    });
            })
            .catch(error => {
                // Catch errors during database query (e.g., connection issue)
                console.error('Database query error:', error);
                const message = `Login failed due to an unexpected server error.`;
                res.status(500).json({ message, error: error.message });
            });
    });
};