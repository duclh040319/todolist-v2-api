import Todo from "./todo.schema.js";

class TodoRepository {
    /**@param {import('../../types/Todo.js').Todo} todo  */
    async createTodo(todo) {
        return Todo.create(todo)
    }

    /**@param {string} userId  */
    async getTodos(userId) {
        return Todo.find({userId});
    }

    /**@param {string} id  */
    async deleteTodo(id) {
        return Todo.findByIdAndDelete(id)
    }

    /**@param {string} id  */
    async getTodoById(id) {
        return Todo.findById(id);
    }

}

export default new TodoRepository();