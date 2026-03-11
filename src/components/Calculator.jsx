import React, { useState } from 'react';

const Calculator = () => {
    const [data, setData] = useState("");

    const clearBTN = () => {
        setData("");
    }

    const delBTN = () => {
        setData(data.substring(0, data.length - 1));
    }

    const addBTN = (e) => {
        const lastChar = data[data.length - 1];
        const isOperator = (char) => ['%', '/', '+', '-', 'x'].includes(char);
        
        if (isOperator(e.target.textContent) && isOperator(lastChar)) {
            return;
        }
        
        setData(data + e.target.textContent);
    }

    const calculate = () => {
        try {
            const expression = data.replace(/x/, "*"); 
            const result = eval(expression); 
            setData(String(result));
        } catch (error) {
            setData("Error");
        }
    }

    return (
        <div className='box'>

            <div className='display'>{data}</div>
            
            <div>
                <button onClick={clearBTN}>AC</button>
                <button onClick={delBTN}>DEL</button> 
                <button onClick={addBTN}>%</button>
                <button onClick={addBTN}>/</button>
            </div>

            <div>
                <button onClick={addBTN}>1</button>
                <button onClick={addBTN}>2</button>
                <button onClick={addBTN}>3</button>
                <button onClick={addBTN}>+</button>
            </div>
           
            <div>
                <button onClick={addBTN}>4</button>
                <button onClick={addBTN}>5</button>
                <button onClick={addBTN}>6</button>
                <button onClick={addBTN}>-</button>
            </div>
            
            <div>
                <button onClick={addBTN}>7</button>
                <button onClick={addBTN}>8</button>
                <button onClick={addBTN}>9</button>
                <button onClick={addBTN}>x</button>
            </div>

            <div>
                <button onClick={addBTN}>00</button>
                <button onClick={addBTN}>0</button>
                <button onClick={addBTN}>.</button>
                <button onClick={calculate}>=</button>
            </div>

        </div>
    )
}

export default Calculator;
