import React, { useState, useEffect } from 'react';
import axios from 'axios';
import doctorImage from '../assets/doctor.png';

function Home() {

  const [doctors, setDoctors] = useState([]);

  useEffect(() => {

    axios.get('http://localhost:5000/doctors')
      .then((res) => {
        setDoctors(res.data);
      })
      .catch((error) => {
        console.log("Error fetching doctors:", error);
      });

  }, []);

  return (
    <div className="container">

      {doctors.map((doctor) => (

        <div className="card" key={doctor.id}>

          <div className="card-content">

            <img src={doctorImage} alt="Doctor" />

            <div className="details">
              <ul>
                <li>Name: {doctor.name}</li>
                <li>Specialization: {doctor.specialization}</li>
                <li>Age: {doctor.age}</li>
                <li>Gender: {doctor.gender}</li>
              </ul>
            </div>

          </div>

          <div>
            <button className="view">View Details</button>
          </div>

        </div>

      ))}

    </div>
  );
}

export default Home;