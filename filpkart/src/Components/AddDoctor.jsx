import React, { useState } from 'react';
import axios from 'axios';

function AddDoctor() {

    const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [spec, setSpec] = useState("");
    const [salary, setSalary] = useState("");
    const [gender, setGender] = useState("");
    const [loading, setLoading] = useState(false);

    async function reg(event) {

        event.preventDefault();

        // Validations
        if (name === "" || age === "" || spec === "" || salary === "" || gender === "") {
            alert("Please fill all data");
            return;
        }

        let obj = {
            name,
            age,
            spec,
            salary,
            gender
        };

        try {
            setLoading(true);

            let res = await axios.post(
                "http://localhost:3000/doctors",
                obj
            );

            console.log(res.data);
            alert("Doctor Registered Successfully!");

            // Reset fields
            setName("");
            setAge("");
            setSpec("");
            setSalary("");
            setGender("");

        } 
        catch (error) {
            console.log(error);
            alert("Something went wrong");
        } 
        finally {
            setLoading(false);
        }
    }

    return (

        <div>
            <h2>Add new Doctor</h2>
            <div className='Form'>
            <form onSubmit={reg} >
                <p>Name:<br/>
                <input
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your name" required
                /></p>
                
                <p>Age:<br/>
                <input
                    type="number"
                    value={age}
                    onChange={(event) => setAge(event.target.value)}
                    placeholder="Enter your Age" required
                /></p>
             
                 <p>Specalization:
                <input
                    type="text"
                    value={spec}
                    onChange={(event) => setSpec(event.target.value)}
                    placeholder="Enter Specialization" required
                /></p>
               
                Salary:<br/>
                <input
                    type="number"
                    value={salary}
                    onChange={(event) => setSalary(event.target.value)}
                    placeholder="Enter Salary" required

                />
                   <br/>
              
               <p>Gender<br/>
                <select
                    value={gender}
                    onChange={(event) => setGender(event.target.value)}
                >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                </select></p>
                   <br/>
                <button className="add" type="submit" disabled={loading}>
                    {loading ? "Loading..." : "Add Doctor" }
                </button>

            </form>
            </div>
        </div>
    );
}

export default AddDoctor;