import React, { useState } from 'react';
import "./App.css";

function Task_5() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    address: '',
    city: '',
    state: '',
    country: '',
    zipcode: '',
    agree: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.agree) {
      alert("You must agree to terms and conditions!");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!formData.email.includes("@")) {
      alert("Invalid email!");
      return;
    }

    console.log("Form Data:", formData);
    alert("Form submitted successfully!");
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: checked
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2 className='heading'>Registration Form </h2>
      <label>Name</label>
      <input type="text" 
      name="name" 
      value={formData.name} 
      onChange={handleChange} 
      required />

      <label>Email</label>
      <input type="email" 
      name="email" 
      value={formData.email} 
      onChange={handleChange} 
      required />

      <label>Phone Number</label>
      <input type="tel" 
      name="phone" 
      value={formData.phone} 
      onChange={handleChange} 
      required />

      <label>Password</label>
      <input type="password" 
      name="password" 
      value={formData.password} 
      onChange={handleChange} 
      required />

      <label>Confirm Password</label>
      <input type="password" 
      name="confirmPassword" 
      value={formData.confirmPassword} 
      onChange={handleChange} 
      required />

      <label>Address</label>
      <input type="text" 
      name="address" 
      value={formData.address} 
      onChange={handleChange} 
      required />

      <label>City</label>
      <input type="text" 
      name="city" 
      value={formData.city} 
      onChange={handleChange} 
      required />

      <label>State</label>
      <input type="text" 
      name="state" 
      value={formData.state} 
      onChange={handleChange} 
      required />

      <label>Country</label>
      <input type="text" 
      name="country" 
      value={formData.country} 
      onChange={handleChange} 
      required />

      <label>Zip Code</label>
      <input type="text" 
      name="zipcode" 
      value={formData.zipcode} 
      onChange={handleChange} 
      required />

      <label className="checkbox">
        <input
          type="checkbox"
          name="agree"
          checked={formData.agree}
          onChange={handleCheckboxChange}
        />
        I agree to the terms and conditions
      </label>

      <button type="submit">Submit</button>
    </form>
  );
}

export default Task_5;