import React from "react";

function DoctorCard({ doctor }) {
  return (
    <div className="col-md-4 mb-4">

      <div className="card doctor-card h-100">

        <img
          src={doctor.image}
          className="card-img-top"
          alt={doctor.name}
        />

        <div className="card-body">

          <h4 className="text-primary">
            {doctor.name}
          </h4>

          <p><strong>Age:</strong> {doctor.age}</p>

          <p><strong>Salary:</strong> ₹{doctor.salary}</p>

          <p>
            <strong>Specialization:</strong> {doctor.specialization}
          </p>

          <p><strong>Gender:</strong> {doctor.gender}</p>

        </div>

      </div>

    </div>
  );
}

export default DoctorCard;