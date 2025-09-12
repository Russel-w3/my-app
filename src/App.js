import {createContext} from "react";
import {MultipleCounter} from "./components/MultipleCounter";

export const CounterContext = createContext();
export const initState = {
    count: 2
}

function App() {
    return (
        <div className="App">
            {/*<Counter />*/}
            <CounterContext.Provider value={initState}>
            <MultipleCounter/>
            </CounterContext.Provider>
        </div>
    );
}

export default App;
