import {useContext, useState} from "react";
import {CounterGroupGenerator} from "./CounterGroupGenerator";
import {CounterGroup} from "./CounterGroup";
import {CounterContext} from "../App";

export function MultipleCounter() {
    //使用的地方
    const { state,dispatch } = useContext(CounterContext);
    const [counterSize, setCounterSize] = useState(state.count);
    return <div>
        <CounterGroupGenerator counterSize={counterSize}
                               onUpdateSize={setCounterSize}/>
        <CounterGroup counterSize={counterSize}/>
    </div>;
}