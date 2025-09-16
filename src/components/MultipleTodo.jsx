import {TodoGroup} from "./TodoGroup";
import {TodoItemGenerator} from "./TodoItemGenerator";

export function MultipleTodo() {
    return <div>
        <div className={"todo-title"}>Todo List</div>
        <TodoItemGenerator/>
        <TodoGroup/>
    </div>;
}