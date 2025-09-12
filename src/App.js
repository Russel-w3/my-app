import {createContext, useReducer} from "react";
import {MultipleCounter} from "./components/MultipleCounter";

export const CounterContext = createContext();
export const initState = {
    count: 6
}

function counterReducer(state, action) {
    return state;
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
                state : state,
                dispatch : dispatch
            }}>
                <MultipleCounter/>
            </CounterContext.Provider>
        </div>
    );
}

export default App;
