import React,{useState} from "react";

const Counter = () => {
    const [counter, setCounter] = useState(100);

    

    const increase = () => {
        setCounter(counter + 1);
    };

    const decrease = () => {
        setCounter(counter - 1) && console.log(counter);
    };
    return(
        <div>
            <h1>Counter App</h1>
            <h2>Counter: {counter}</h2>
            <button id="increaseButton" onClick={increase}>Increase</button>
            <button id="decreaseButton" onClick={decrease}>Decrease</button>
        </div>


    );
};

export default Counter;