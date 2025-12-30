import todoService from "./todo.service.js";

class TodoController {
    /**
     * 
     * @param {import('express').Request} req 
     * @param {import('express').Response} res 
     */
    async createTodo(req, res) {
        try {
            const { title } = req.body;
            // @ts-ignore
            const userId = req.user.id; // Populated by auth middleware
            const todo = await todoService.createTodo(title, userId);
            res.status(201).json(todo);
        } catch (error) {
            // @ts-ignore
            res.status(400).json({ message: error.message });
        }
    }

    /**
     * 
     * @param {import('express').Request} req 
     * @param {import('express').Response} res 
     */
    async getTodos(req, res) {
        try {
            // @ts-ignore
            const userId = req.user.id;
            const todos = await todoService.getTodos(userId);
            res.status(200).json(todos);
        } catch (error) {
            // @ts-ignore
            res.status(400).json({ message: error.message });
        }
    }

    /**
     * 
     * @param {import('express').Request} req 
     * @param {import('express').Response} res 
     */
    async getTodo(req, res) {
        try {
            // @ts-ignore
            const todo = await todoService.getTodo(req.params.id, req.user.id);
            res.status(200).json(todo);
        } catch (error) {
            // @ts-ignore
            const status = error.message.includes("Forbidden") ? 403 : 404;
            // @ts-ignore
            res.status(status).json({ message: error.message });
        }
    }

    /**
     * 
     * @param {import('express').Request} req 
     * @param {import('express').Response} res 
     *//**
     * 
     * @param {import('express').Request} req 
     * @param {import('express').Response} res 
     */
    async deleteTodo(req, res) {
        try {
            // @ts-ignore
            await todoService.deleteTodo(req.params.id, req.user.id);
            res.status(200).json({ success: true, message: "Todo deleted" });
        } catch (error) {
            // @ts-ignore
            const status = error.message.includes("Forbidden") ? 403 : 404;
            // @ts-ignore
            res.status(status).json({ message: error.message });
        }
    }
}

export default new TodoController();