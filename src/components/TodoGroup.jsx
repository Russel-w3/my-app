import {useContext, useState} from "react";
import {TodoContext} from "../contexts/TodoContext";
import {TodoItem} from "./TodoItem";

export function TodoGroup() {
    const {state, dispatch} = useContext(TodoContext)
    const [inputValue, setInputValue] = useState("");

    const handleAdd = () => {
        if (!inputValue.trim()) return;

        dispatch({
            type: "ADD_TODO",
            payload: { text: inputValue }
        });

        setInputValue("");
    };

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    return <div>
            <div>
                <input
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                />
                <button onClick={handleAdd}>
                    add
                </button>
            </div>
            {
                state.map((item, index) => {
                    return <TodoItem todo={item} key={index}/>
                })
            }
        </div>
        }