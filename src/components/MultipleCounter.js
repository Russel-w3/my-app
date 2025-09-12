import {useState} from "react";
import {CounterGroupGenerator} from "./CounterGroupGenerator";
import {CounterGroup} from "./CounterGroup";

export function MultipleCounter() {
    const [counterSize, setCounterSize] = useState(3);
    return <div>
        <CounterGroupGenerator counterSize={counterSize}
                               onUpdateSize={setCounterSize}/>
        <CounterGroup counterSize={counterSize}/>
    </div>;
}