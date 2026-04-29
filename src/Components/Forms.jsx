// src/UserForm.js

import React, { useState } from 'react';

const UserForm = () => {
  
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    description: '',
    email: '',
    password: ''
  });

  const [submitted, setSubmitted] = useState(false);
  

  const handleChange = (e) => {

    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    console.log('Form Data Submitted:', formData);
    alert('Form Submitted')
  };

  return (
    <div>
      {submitted ? (
        <div>
          <h2>Form Submitted</h2>
          <pre>{JSON.stringify(formData, null, 2)}</pre>
        </div>
      ) : (
        <div className="form-container">
          <form onSubmit={handleSubmit}>
            <div>
              <label>
                Name:
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>
            <div>
              <label>
                Last Name:
                <input
                  type="text"
                  name="surname"
                  value={formData.surname}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>
            <div>
              <label>
                Description:
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>
            <div>
              <label>
                Email:
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>
            <div>
              <label>
                Password:
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>
            <button className="button"type="submit">Submit</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default UserForm;
