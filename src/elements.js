import React, { useState } from 'react';
import './App.css';

function Inp() {
    const [used, setUsed] = useState("");
    const [addbalance, setAddbalance] = useState("");
    const [balance, setBalance] = useState(0);
    const [logs, setLogs] = useState([]);

    function namechange(e) {
        setUsed(e.target.value);
    }

    function handleSubmit() {
        const amountNum = parseInt(addbalance);

        if (isNaN(amountNum) || used.trim() === "") {
            alert("Please enter a valid description and amount.");
            return;
        }

        setBalance(prevBalance => prevBalance + amountNum);

        const newLog = {
            id: Date.now(),
            usedfor: used,
            amount: amountNum,
        };
        setLogs(prevLogs => [...prevLogs, newLog]);

        setUsed("");
        setAddbalance("");
    }

    function colourchange() {
        if (balance < 0) {
            return "red";
        } else if (balance > 0) {
            return "green";
        }
        return "black"; 
    }

    function deletediv(idToRemove, amountToSubtract) {
        
        setLogs(prevLogs => prevLogs.filter(log => log.id !== idToRemove));
        
        setBalance(prevBalance => prevBalance - amountToSubtract);
    }

    return (
        <>
            <div className="cont">
                <h1 style={{ color: colourchange() }}>Balance: ${balance}</h1>
                <h1 style={{ color: 'blue' }}>USAGE</h1>
                <input 
                    type="text" 
                    onChange={namechange} 
                    value={used} 
                    placeholder='used for' 
                />
                <br></br>
                
               <h1 style={{color:'blue'}}>AMOUNT</h1>
                <input 
                    type="number" 
                    onChange={(e) => setAddbalance(e.target.value)} 
                    value={addbalance} 
                    placeholder='Amount' 
                />
                <button onClick={handleSubmit} className="sub">Submit</button>
            </div>
       <div className="log-div"> 
            <h1 style={{ color: "blue" }}>LOGS</h1>
            
            <div className="logs">
                {logs.length === 0 ? (
                    <div className="trans">no transaction yet</div>
                ) :(
                    logs.map((log) => (
                        <div key={log.id} className="log-item">
                            <div className="order"> 
                                <div className="usedfor">{log.usedfor}</div>
                                <hr />
                                <div className="amount">${log.amount}</div>
                            
                                <button onClick={() => deletediv(log.id, log.amount)} className="del">
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
            </div>
        </>
    );
}

export default Inp;
