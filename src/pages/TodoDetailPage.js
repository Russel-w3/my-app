import {useParams} from "react-router";
import {useContext} from "react";
import {TodoContext} from "../contexts/TodoContext";
import {TodoItem} from "../components/TodoItem";

export function TodoDetailPage() {
    const {id} = useParams()
    const {state} = useContext(TodoContext)
    const todo = state.filter((todo) => todo.id === parseInt(id))

    if (todo.length === 0) {
        return <div className="not-found">Not Found</div>
    }

    return <div className="todo-detail">
        <TodoItem todo={todo[0]} index={id}/>
    </div>
}