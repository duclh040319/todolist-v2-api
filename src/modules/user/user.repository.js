import  User from './user.schema.js';

class UserRepository {
    /**@param {import('../../types/User.js').User} data  */
    async createUser(data) {
        return User.create(data)
    }

    /**
     * 
     * @param {string} username 
     * @param {string} password 
     * @returns 
     */
    async getUser(username, password) {
        return User.findOne({username,password});
    }
}

export default new UserRepository();