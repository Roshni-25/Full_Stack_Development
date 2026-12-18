import { useState } from 'react';

export const CustomerForm = () => {
    const [id, setId] = useState(0);
    const [name, setName] = useState('');
    const [salary, setSalary] = useState(0);
    const [idErr, setIdErr] = useState('');
    const onNameChange=(e)=>{
        var name1 = e.target.value;
        setName(name1);
        if(name1=='' || name1.length==0){
            setName_Err('name is blank or empty')
        }
    }

    return (
        <div className="container">
            <form className="bg-info p-5 w-75 m-5">
                <div className="row">
                    <label className="col-md-4">Enter Id</label>
                    <input
                        className="form-control col-md-4"
                        value={id}
                        onChange={(event) => {
                            var id1 = event.target.value;
                            setId(id1);
                            if (id1 === '') {
                                alert('id is blank');
                                setIdErr('id is blank');
                            }

                            if (id1 <= 0) {
                                setIdErr('id can not be zero or negative');
                            }
                            else if (isNaN(id1)) {
                                setIdErr('id is not a number');
                            }
                            else if ((id1 < 10000 || id1 > 50000)) {
                                setIdErr('invalid id not in the range 10000 - 50000');
                            }
                            else {
                                setIdErr('');
                            }
                        }}
                    />
                    <span className="col-md-4 text-danger">{idErr}</span>
                </div>

                <div className="row mt-1">
                    <label className="col-md-4">Enter Name</label>
                    <input
                        className="form-control col-md-4"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                    />
                </div>

                <div className="row mt-1">
                    <label className="col-md-4">Enter Salary</label>
                    <input
                        className="form-control col-md-4"
                        value={salary}
                        onChange={(event) => setSalary(event.target.value)}
                    />
                </div>

                <div className="row mt-1">
                    <button type="submit" className="btn btn-success col">send</button>
                    <button type="reset" className="btn btn-success col ms-1">cancel</button>
                </div>
            </form>
        </div>
    );
};