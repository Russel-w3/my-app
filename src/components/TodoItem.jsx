import {useContext} from "react";
import {TodoContext} from "../contexts/TodoContext";

export function TodoItem(props) {
    const {state, dispatch} = useContext(TodoContext)

    function makeAsDone() {
        dispatch({
            type: "TOGGLE_TODO",
            payload: {id: props.todo.id}
        })
    }

    const handleDelete = () => {
        dispatch({
            type: "DELETE_TODO",
            payload: {id: props.todo.id}
        });
    };

    return <div className = "todo-parent">
        <div className={"todo-item"}>
            <span
                className={props.todo.done ? "todo-done" : ""}
                onClick={makeAsDone}
            >
            {props.todo.text}
        </span>
        </div>

        <button className="delete-btn" onClick={handleDelete}>
            X
        </button>
    </div>

}