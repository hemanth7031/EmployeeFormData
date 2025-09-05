import styled from "@emotion/styled";
import React, { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "./Table.css";

const TableData = () => {
  const [formData, SetFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    place: "",
  });

  const [show, setShow] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    SetFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!formData.email.trim()) {
      toast.error("Email is required");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      toast.error("Invalid email format");
      return;
    }
    try {
      const apiUrl = "http://localhost:5000/employees/add-emp";

      fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      SetFormData({
        name: "",
        email: "",
        phone: "",
        city: "",
        place: "",
      });
      toast.success("Successfully added the data");
    } catch (error) {
      console.error("Error submitting data", error);
      toast.error("Failed to add data");
    }
  };


  return (
    <>
      <div className="container">
        <form action="" onSubmit={handleSubmit}>
          <div>
            <h3 style={{ marginBottom: "30px" }}>Employee Deatiles</h3>
          </div>
          <div>
            <label htmlFor="">Name: </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="">Email: </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="">Phone: </label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="">City: </label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
            />
          </div>
          <div>
            <label htmlFor="">Place: </label>
            <input
              type="text"
              name="place"
              value={formData.place}
              onChange={handleChange}
            />
          </div>
          <input type="submit" value="Submit"></input>
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
};

export default TableData;
