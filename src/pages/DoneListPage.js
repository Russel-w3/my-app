import {useContext} from "react";
import {TodoContext} from "../contexts/TodoContext";

export function DoneListPage() {

    const {state} = useContext(TodoContext);
    const doneTodos = state.filter((todo) => todo.done);
    return (
        <div className="done-page">
            <h2>done List</h2>
            {doneTodos.map((todo) => (
                <div key={todo.id} className="todo-item">
                    <span className="todo-done">{todo.text}</span>
                </div>
            ))}
        </div>
    );
}