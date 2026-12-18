//named export
import { useState } from "react"
export const Person=()=>{

    const[id,changeId]=useState(101)
    const[name,changeName]=useState('Surekha prasad')
    const[salary,changeSalary]=useState(300000)
    
    const changePerson=()=>{
        changeId(103);
        changeName("Mamta Yadav");
        changeSalary(50000)
    }
     const reset = () => {
        changeId(101);
        changeName('Surekha prasad');
        changeSalary(300000);
    };
    return(
        <div className="container p-5 m-5 w-75">
            <table className="table table-border table-striped bg-success text-light ">
                <tr>
                    <td colSpan="3">Person Component</td>
                </tr>
            <tr>
            {/* <td><h3>Person Component</h3></td> */}
            <td><div>Id is {id}</div></td>
            <td><div>Name is {name}</div></td>
            <td><div>Salary is {salary}</div></td>
            
            </tr>
            </table>
            <div>
                <button onClick={()=>changeId(102)} className="ms-1">change Id</button>
                <button onClick={()=>changeName('Sunita Sinha')} className="ms-1">change Name</button>
                <button onClick={()=>changeSalary(230000)} classSalary="ms-1">change Salay</button>
                </div>
                <div>

                 <button className="btn btn-primary mt-2" onClick={reset}>Reset</button>
            </div>
            <div>
                
                 <button className="btn btn-primary mt-2" onClick={changePerson}>changePerson</button>
                 </div>
        </div>
        
    )
}
export default Person