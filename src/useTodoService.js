import {api} from "./api/Api";

export function useTodoService() {
    const loadTodos = () => {
        return api.get("/todos")
            .then(response => response.data);
    }

    const createTodo = (input) => {
        return api.post("/todos", {text: input.trim(), done: false})
            .then(res => res.data);
    }

    const deleteTodoById = (item) => {
        api.delete("/todos/" + item.id)
    }

    const updateTodo = (params) => {
        return api.put("/todos/" + params.todo.id, {text: params.todo.text, done: !params.todo.done})
            .then(res => res.data);
    }

    const editTodo = (todo) => {
        return api.put("/todos/" + todo.id, {text: todo.text, done: todo.done})
            .then(res => res.data);
    }

    return {loadTodos, createTodo, deleteTodoById, updateTodo, editTodo};

}