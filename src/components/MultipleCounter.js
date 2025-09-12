import {useContext, useState} from "react";
import {CounterGroupGenerator} from "./CounterGroupGenerator";
import {CounterGroup} from "./CounterGroup";
import {CounterContext} from "../App";

export function MultipleCounter() {
    const { count } = useContext(CounterContext);
    const [counterSize, setCounterSize] = useState(count);
    return <div>
        <CounterGroupGenerator counterSize={counterSize}
                               onUpdateSize={setCounterSize}/>
        <CounterGroup counterSize={counterSize}/>
    </div>;
}