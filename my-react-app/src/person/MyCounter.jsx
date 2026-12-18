
import { useState } from "react";

function MyCounter() {

    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);

    return (
        <div className="container bg-success p-5 m-5 w-50">

            <h2>This is Counter App</h2>

            <h4>Counter 1: {count1}</h4>

            <button onClick={() => setCount1(count1 + 1)}>
                Increment
            </button>

            <button onClick={() => setCount1(count1 - 1)}>
                Decrement
            </button>

            <hr />

            <h4>Counter 2: {count2}</h4>

            <button onClick={() => setCount2(count2 + 1)}>
                Increment
            </button>

            <button onClick={() => setCount2(count2 - 1)}>
                Decrement
            </button>

        </div>
    );
}

export default MyCounter;
