export function todoReducer(state, action) {
    const id = action.payload.id
    switch (action.type) {
        case "DELETE_TODO":
            return state.filter((value) => value.id !== id);
        case "ADD_TODO":
            return [...state, action.payload];
        case "LOAD_TODOS":
            return action.payload;
        case "UPDATE_TODO":
            return state.map(todo => {
                if(todo.id === action.payload.id){
                    return action.payload;
                }
                return todo;
            })
        default:
            return state
    }
}