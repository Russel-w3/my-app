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
            payload: {text: inputValue}
        });

        setInputValue("");
    };

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    if (state.length === 0) {
        return (
            <div className="no-todos">
                Add the things you need to do today...
                <div className="input-group">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                    />

                    <button className="add-btn" onClick={handleAdd}>
                        add
                    </button>
                </div>
            </div>

        );
    }

    return <div>
        {
            state.map((item, index) => {
                return <TodoItem todo={item} key={index}/>
            })
        }
        <div className="input-group">
            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
            />

            <button className="add-btn" onClick={handleAdd}>
                add
            </button>
        </div>
    </div>
}