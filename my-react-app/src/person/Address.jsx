import { useEffect, useState } from 'react';

export const Address = (props) => {
    const [clock, setClock] = useState(new Date().toLocaleTimeString());
    const [time, setTimer] = useState(1);
    const [timerRunning, setTimerRunning] = useState(false);
    const [addr, setAddr] = useState({
        id: 1001,
        city: 'bangalore',
        state: 'karnataka'
    });

    useEffect(() => {
        const clockInterval = setInterval(() => {
            setClock(new Date().toLocaleTimeString());
        }, 1000);

        return () => clearInterval(clockInterval);
    }, []);

    useEffect(() => {
        if (!timerRunning) {
            return undefined;
        }

        const timerInterval = setInterval(() => {
            setTimer(previousTime => previousTime + 1);
        }, 1000);

        return () => clearInterval(timerInterval);
    }, [timerRunning]);

    const changeId = () => {
        setAddr({
            ...addr,
            id: 10001
        });
    };

    const startClock1 = () => {
        setClock(new Date().toLocaleTimeString());
    };

    const startTimer1 = () => {
        setTimerRunning(true);
    };

    const changeAddress = () => {
        setAddr({
            ...addr,
            id: 90000777,
            city: 'lucknow',
            state: 'uttar pradesh'
        });
    };

    return (
        <div className="container border-primary w-50 p-5 m-5 bg-secondary text-light">
            <p>Timer is {time}</p>
            <p>{clock}</p>
            <p>Address is {JSON.stringify(addr)}</p>
            <p>id is {addr.id}</p>
            <p>city is {addr.city}</p>
            <p>state is {addr.state}</p>
            <p>Country is {props.country}</p>
            <p>
                <button onClick={changeId}>change id</button>
                <button onClick={changeAddress}>change address</button>
                <button onClick={startTimer1}>start timer</button>
                <button onClick={startClock1}>start clock</button>
            </p>
        </div>
    );
};

export const Address1 = Address;