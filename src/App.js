import {Counter} from "./components/Counter";
import {useState} from "react";

function CounterGroupGenerator(props) {
    function updateSize(event) {
        let number = parseInt(event.target.value);
        if (!Number.isNaN(number)) {
            props.onUpdateSize(number);
        }
    }

    function reset() {
        props.onUpdateSize(0);
    }

    return <div>
        size:
        {/*update counterSize*/}
        <input type="number"
               value={props.counterSize || 0}
               onChange={updateSize}/>
        <button onClick={reset}>Reset</button>
    </div>;
}

function CounterGroup(props) {
    return <div>
        {
            new Array(props.counterSize).fill(1).map((value, index) => {
                return <Counter key={index}/>
            })
        }
    </div>;
}

function MultipleCounter() {
    const [counterSize, setCounterSize] = useState(3);
    return <div>
        <CounterGroupGenerator counterSize={counterSize}
                               onUpdateSize={setCounterSize}/>
        <CounterGroup counterSize={counterSize}/>
    </div>;
}


function App() {
    return (
        <div className="App">
            {/*<Counter />*/}
            <MultipleCounter/>
        </div>
    );
}

export default App;
