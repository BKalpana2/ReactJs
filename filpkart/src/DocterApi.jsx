import React, { useState, useEffect } from 'react';

function DocterApi() {

    const [doctors, setDoctors] = useState([]);

    useEffect(() => {

        fetch("https://doc-back-v2nv.onrender.com/doctors")
            .then((response) => response.json())
            .then((data) => {
                setDoctors(data);
            })
            .catch((error) => {
                console.log(error);
            });

    }, []);

    return (
        <div className="container">

            <h1>Doctors Details</h1>

            <div className="doctor-container">

                {doctors.map((doctor) => {

                    return (

                        <div className="doctor-card" key={doctor.id}>

                            <h2>{doctor.name}</h2>

                            <p><strong>ID:</strong> {doctor.id}</p>

                            <p><strong>Specialization:</strong> {doctor.specialization}</p>

                            <p><strong>Age:</strong> {doctor.age}</p>

                            <p><strong>Gender:</strong> {doctor.gender}</p>

                            <p><strong>Salary:</strong> ₹{doctor.salary}</p>

                        </div>

                    );

                })}

            </div>

        </div>
    );
}

export default DocterApi;