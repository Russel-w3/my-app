import {useContext} from "react";
import {CounterGroupGenerator} from "./CounterGroupGenerator";
import {CounterGroup} from "./CounterGroup";
import {CounterContext} from "../App";

export function MultipleCounter() {
    //使用的地方
    const { state,dispatch } = useContext(CounterContext);
    return <div>
        <CounterGroupGenerator counterSize={state.count}/>
        <CounterGroup counterSize={state.count}/>
    </div>;
}