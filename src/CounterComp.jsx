import { useCounterStore } from "./useCounterStore";


function CounterComp(props) {
    const count = useCounterStore((state) => state.count);
    const inc = useCounterStore((state) => state.inc);
    const dec = useCounterStore((state) => state.dec);
    const reset = useCounterStore((state) => state.reset);
    
    return (<div className="jumbotron">
        <div style={{textAlign:'center',marginTop:'50px'}}>
            <h1>Count:{JSON.stringify(count)}</h1>
            <br /><hr/><br/>
            <button className="btn btn-primary" onClick={inc}>Increment</button>
            &nbsp;<button className="btn btn-danger" onClick={dec}>Decrement</button>
           &nbsp; <button className="btn btn-warning" onClick={reset}>Reset</button>
        </div>
    </div>)
}

export default CounterComp;