import jwt from 'jsonwebtoken';

import authService from './auth.service.js';

class AuthController {
    /**
     * 
     * @param {import('express').Request} req 
     * @param {import('express').Response} res 
     */
    async register(req, res) {
        try {
            const { username, password } = req.body;
            const user = await authService.createUser(username, password);

            res.status(201).json({
                success: true,
                data: user
            })
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({
                    message: error.message
                })
            }
        }
    }

    /**
     * 
     * @param {import('express').Request} req 
     * @param {import('express').Response} res 
     */
    async login(req, res) {
        try {
            const { username, password } = req.body;
            const user = await authService.login(username, password);
            const token = jwt.sign({ id: user._id, username: user.username }, 'secret', { expiresIn: '60s' })
            res.status(200).json({
                success: true,
                token
            })
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ message: error.message })
            }
        }
    }
}

export default new AuthController();