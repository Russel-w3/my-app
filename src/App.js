import {createContext, useReducer} from "react";
import {MultipleCounter} from "./components/MultipleCounter";

export const CounterContext = createContext();
export const initState = {
    count: 6
}

function counterReducer(state, action) {
    console.log(state, action);
    switch (action.type) {
        case "UPDATE_SIZE":
            return {count: action.payload.number}
        case "RESET":
            return {count: 0}
        default:
            return state;
    }
}

function App() {
    const [state, dispatch] = useReducer(counterReducer, initState);

    // let value = {
    //     state: state,
    //     dispatch: dispatch
    // }

    return (
        <div className="App">
            {/*<Counter />*/}
            <CounterContext.Provider value={{
                //声明的地方
                state: state,
                dispatch: dispatch
            }}>
                <MultipleCounter/>
            </CounterContext.Provider>
        </div>
    );
}

export default App;
