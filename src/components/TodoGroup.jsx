import {useContext, useState} from "react";
import {TodoItem} from "./TodoItem";

import {TodoContext} from "../contexts/TodoContext";
import {useNavigate} from "react-router";
import {useTodoService} from "../useTodoService";
import { Modal } from 'antd';


export function TodoGroup() {
    const {state, dispatch} = useContext(TodoContext)
    const navigate = useNavigate()
    const {deleteTodoById, editTodo} = useTodoService();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTodo, setEditingTodo] = useState(null);
    const [editText, setEditText] = useState("");

    const showModal = (item) => {
        setEditingTodo(item);
        setEditText(item.text);
        setIsModalOpen(true);
    };
    const handleOk = () => {
        if(!editingTodo) { setIsModalOpen(false); return; }
        editTodo({...editingTodo, text: editText})
            .then(updated => {
                dispatch({type: 'UPDATE_TODO', payload: updated});
                setIsModalOpen(false);
                setEditingTodo(null);
                setEditText("");
            });
    };
    const handleCancel = () => {
        setIsModalOpen(false);
        setEditingTodo(null);
        setEditText("");
    };

    function deleteToto(item) {
        deleteTodoById(item);
        dispatch({
            type: "DELETE_TODO",
            payload: {id: item.id}
        })
    }

    function NavToDetail(item) {
        navigate(`/todos/${item.id}`);
    }

    return <div>
        <div className={"todo-title"}>Todo List</div>
        {state.length === 0 ? (
            <div className="todo-empty">Add the things you need to do today...</div>
        ) : (
            state.map((item, index) => (
                <div className="todo-row" key={index}>
                    <TodoItem todo={item} index={index}/>
                    <button type="button" className={"todo-delete-button"} onClick={() => deleteToto(item)}>X</button>
                    <button type="button" className={"todo-detail-button"} onClick={() => NavToDetail(item)}>Detail
                    </button>
                    <button type="button" className={"todo-edit-button"} onClick={() => showModal(item)}>Edit</button>
                </div>
            ))
        )}
        <Modal
            title="Edit Todo"
            open={isModalOpen}
            onOk={handleOk}
            onCancel={handleCancel}
        >
            <input style={{width:'100%'}} value={editText} onChange={e=>setEditText(e.target.value)} />
        </Modal>
    </div>;
}