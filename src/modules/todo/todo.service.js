import todoRepository from "./todo.repository.js";

class TodoService {
    /**
     * 
     * @param {string} title 
     * @param {string} userId 
     * @returns 
     */
    async createTodo(title, userId) {
        if (!title) throw new Error("Title required");
        if (!userId) throw new Error("Unauthorized");

        return todoRepository.createTodo({
            title,
            complete: false,
            userId
        });
    }

    /**@param {string} userId  */
    async getTodos(userId) {
        if (!userId) throw new Error("Unauthorized");
        return todoRepository.getTodos(userId);
    }

    /**
     * 
     * @param {string} id 
     * @param {string} userId 
     * @returns 
     */
    async deleteTodo(id, userId) {
        await this.getTodo(id, userId); // Reusing getTodo to check ownership
        return todoRepository.deleteTodo(id);
    }

    /**
     * 
     * @param {string} id 
     * @param {string} userId 
     * @returns 
     */
    async getTodo(id, userId) {
        if (!id) throw new Error("ID required");
        
        const todo = await todoRepository.getTodoById(id);
        if (!todo) throw new Error("Todo not found");

        // Fixed: Security Check - Ensure the user owns this todo
        if (todo.userId.toString() !== userId.toString()) {
            throw new Error("Forbidden: You do not own this todo");
        }
        
        return todo;
    }
}

export default new TodoService();