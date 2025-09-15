import {useContext} from "react";

import {TodoContext} from "../contexts/TodoContext";
import {api} from "../api/Api";

function updateTodo(params) {
    console.log(params)
    return api.put("/todos/" + params.todo.id, {text: params.todo.text, done: !params.todo.done});
}

export function TodoItem(props) {
    const {dispatch} = useContext(TodoContext)

    function makeAsDone() {
        updateTodo(props)
            .then(res => res.data)
            .then((todo) => dispatch({
                type: "UPDATE_TODO",
                payload: todo
            }))

    }

    return <div className={"todo-item"}>
        <span className={props.todo.done ? "todo-done" : ""} onClick={makeAsDone}>
            {props.todo.text}
        </span>
    </div>;
}