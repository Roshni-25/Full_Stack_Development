import { Component } from "react";

class Counter extends Component {
    constructor() {
        super();

        this.state = {
            count: 0,
            timecount: 0
        };
    }

    increment = () => {
        this.setState({
            count: this.state.count + 1
        });
    };

    decrement = () => {
        this.setState({
            count: this.state.count - 1
        });
    };

    timer = () => {
        this.interval = setInterval(() => {
            this.setState({
                timecount: this.state.timecount + 1
            });
        }, 1000);
    };

    clock = () =>{
        setInterval(()=>{
            this.setState({
                time:new Date().toLocaleTimeString()
            })
        },1000)
    }

    componentDidMount() {
        this.timer();
        this.clock();
    }

    componentWillUnmount() {
        clearInterval(this.interval);
        clearInterval(this.clock);
    }

    render() {
        return (
            <div className="container row">

                <div className="col border border-primary text-light bg-dark p-5 m-3">
                    <h2>Increment Counter</h2>

                    <div>Count is {this.state.count}</div>

                    <button
                        className="btn btn-primary mt-3"
                        onClick={this.increment}
                    >
                        Increment
                    </button>
                </div>

                <div className="col border border-primary text-light bg-success p-5 m-3">
                    <h2>Decrement Counter</h2>

                    <div>Count is {this.state.count}</div>

                    <button
                        className="btn btn-primary mt-3"
                        onClick={this.decrement}
                    >
                        Decrement
                    </button>
                </div>

                <div className="col border border-primary text-light bg-warning p-5 m-3">
                    <h2>Timer</h2>

                    <div>Time: {this.state.timecount} seconds</div>
                </div>
                <div className="col border border-primary text-light bg-info p-5 m-3">
                    <h2>Digital Clock</h2>
                    <div>{this.state.time}</div>
                </div>
            </div>
        );
    }
}

export default Counter;