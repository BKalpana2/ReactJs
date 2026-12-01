import React, { useState } from 'react'
import axios from 'axios'
function HttpRequest() {
    const[name,setName]=useState("");
    const[age,setAge]=useState("");
    const[specialisation,setSpec]=useState("");
    const[salary,setSalary]=useState("");
    const[gender,setGender]=useState("");
    const[loading,setLoading]=useState(false);

    async function reg(event){
        event.preventDefault();
        let obj={name,age,specialisation,salary,gender}
        try{
            setLoading(true);
            let res=await axios.post("http://localhost:3000/doctors",obj);
            console.log(res);
            alert("stored!!");
        }
        catch(err){
            alert("Something went wrong");
        }
        finally{
            setLoading(false);
        }
    }
  return (
    <div>

        <form onSubmit={reg}>
            <input type="text"placeholder='name' onChange={(event)=>setName(event.target.value)} /><br/>
            <input type="number" placeholder='age' onChange={(event)=>setAge(event.target.value)} /><br/>
            <input type="text" placeholder='specialisation' onChange={(event)=>setSpec(event.target.value)} /><br/>
            <input type="number" placeholder='salary' onChange={(event)=>setSalary(event.target.value)} /><br/>
            <select onChange={(event)=>setGender(event.target.value)}>
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
            </select><br></br>
            <button>
                {loading==true?"Loading....":"AddDoctor"}
            </button>
        </form>

    </div>
  )
}

export default HttpRequest
