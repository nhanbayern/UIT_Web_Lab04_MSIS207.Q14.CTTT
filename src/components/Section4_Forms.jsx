/* Section 4: Forms - Controlled vs Uncontrolled Components */

import React, { useState, useRef } from "react";

/**
 * Section 4.1: Controlled Form Component
 * State manages form data - React controls the input value
 */
export const ControlledForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    country: "vietnam",
    terms: false,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Validation function
  const validateForm = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    } else if (formData.username.length < 3) {
      newErrors.username = "Username must be at least 3 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.terms) {
      newErrors.terms = "You must accept the terms and conditions";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length === 0) {
      console.log("Controlled Form Data:", formData);
      setSubmitted(true);
      // Reset form after 2 seconds
      setTimeout(() => {
        setFormData({
          username: "",
          email: "",
          password: "",
          country: "vietnam",
          terms: false,
        });
        setSubmitted(false);
      }, 2000);
    } else {
      setErrors(validationErrors);
    }
  };

  if (submitted) {
    return (
      <div className="success-message">
        <h3>Form Submitted Successfully!</h3>
        <p>Check the console for form data</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Controlled Form</h2>
      <p className="note">
        Form inputs are controlled by React state. Each keystroke updates state.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className={errors.username ? "error" : ""}
          />
          {errors.username && (
            <span className="error-text">{errors.username}</span>
          )}
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? "error" : ""}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={errors.password ? "error" : ""}
          />
          {errors.password && (
            <span className="error-text">{errors.password}</span>
          )}
        </div>

        <div className="form-group">
          <label>Country:</label>
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
          >
            <option value="vietnam">Vietnam</option>
            <option value="usa">USA</option>
            <option value="uk">UK</option>
            <option value="japan">Japan</option>
          </select>
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
            />
            I accept the terms and conditions
          </label>
          {errors.terms && <span className="error-text">{errors.terms}</span>}
        </div>

        <button type="submit">Submit Controlled Form</button>
      </form>

      <div className="note">
        <p>Current Form Data (Live Update):</p>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
};

/**
 * Section 4.2: Uncontrolled Form Component
 * Uses refs to access form data - DOM controls the input value
 */
export const UncontrolledForm = () => {
  const usernameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const countryRef = useRef();
  const termsRef = useRef();

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Get values from refs
    const data = {
      username: usernameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
      country: countryRef.current.value,
      terms: termsRef.current.checked,
    };

    console.log("Uncontrolled Form Data:", data);
    setFormData(data);
    setSubmitted(true);

    // Reset form
    setTimeout(() => {
      e.target.reset();
      setSubmitted(false);
      setFormData(null);
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="success-message">
        <h3>Form Submitted Successfully!</h3>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Uncontrolled Form</h2>
      <p className="note">
        Form inputs are uncontrolled. Data is accessed via refs on submit.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            ref={usernameRef}
            defaultValue=""
            required
            minLength={3}
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input type="email" ref={emailRef} defaultValue="" required />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            ref={passwordRef}
            defaultValue=""
            required
            minLength={6}
          />
        </div>

        <div className="form-group">
          <label>Country:</label>
          <select ref={countryRef} defaultValue="vietnam">
            <option value="vietnam">Vietnam</option>
            <option value="usa">USA</option>
            <option value="uk">UK</option>
            <option value="japan">Japan</option>
          </select>
        </div>

        <div className="form-group">
          <label>
            <input type="checkbox" ref={termsRef} required />I accept the terms
            and conditions
          </label>
        </div>

        <button type="submit">Submit Uncontrolled Form</button>
      </form>

      <div className="note">
        <p>Key Differences:</p>
        <ul>
          <li>
            <strong>Controlled:</strong> React state controls input value
          </li>
          <li>
            <strong>Uncontrolled:</strong> DOM controls input value, accessed
            via refs
          </li>
          <li>
            <strong>Controlled:</strong> Real-time validation, live updates
          </li>
          <li>
            <strong>Uncontrolled:</strong> Simpler, less React code
          </li>
        </ul>
      </div>
    </div>
  );
};

/**
 * FormComparison - Wrapper component to display both forms side by side
 */
export const FormComparison = () => {
  return (
    <div className="page">
      <h2>Section 4: Forms - Controlled vs Uncontrolled</h2>
      <div className="comparison-grid">
        <ControlledForm />
        <UncontrolledForm />
      </div>
    </div>
  );
};
