import {Component} from "react";
class Employee extends Component{
    constructor(){
        super();
        this.state={
            "id":10001,
            "name":"Raj",
            "salary":25000,
            "dob":"11/12/2000"
        }
    }
    classEmpState=()=>{
        this.setState({
            "id":100002,
            "name":"sita verma",
            "salary":90000,
            "dob":"21/1/1998"
        })
    }
    render(){
        return(
            <>
                <div className="bg-danger text-warning p-5 border-primary w-50 ms-5" style={{"textAlign":"left", "borderRadius":"10pt"}}>
                <h2>Employee Component</h2>
                <div>id is {this.state.id}</div>
                <div>name is {this.state.name}</div>
                <div>salary is {this.state.salary}</div>
                <div>dob is {this.state.dob}</div>
                <div>
                    <button type="button" className="btn btn-info" onClick={this.classEmpState}>Change Employee</button>
                </div>
                </div>
            </>
        )
    }
}
export default Employee;