import userRepository from '../user/user.repository.js';

class AuthService {
    /**
     * 
     * @param {string} username 
     * @param {string} password 
     */
    async createUser(username, password) {
        if (!username) throw new Error("User required");
        if (!password) throw new Error("Password required");

        return userRepository.createUser({ username, password });
    }

    /**
     * 
     * @param {string} username 
     * @param {string} password 
     */
    async login(username, password) {
        if (!username) throw new Error("Please enter username");
        if (!password) throw new Error("Please enter password");

        const user = await userRepository.getUser(username, password);
        if (!user) throw new Error("Username or password incorrect")
            return user;
    }
}

export default new AuthService();