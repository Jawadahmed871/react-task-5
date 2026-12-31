import React, { useState } from "react";
import "./Form.css";

const Form = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [gender, setGender] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Name:", name);
    console.log("Age:", age);
    console.log("Address:", address);
    console.log("Gender:", gender);
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form">

        <div className="form-group">
          <label>First Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Age</label>
          <input
            type="number"
            placeholder="Enter age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Address</label>
          <input
            type="text"
            placeholder="Enter address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <button type="submit">Save</button>
      </form>
    </div>
  );
};

export default Form;




// FIRST NAME 
// LAST NAME 
// AGE
// ADDRESS
// EMAIL
// GENDER
  // MALE
  // FEMALE
  // OTHER
  // subject: 10 subject name selecte field show an array
// make a submit form to show all these above values in console output