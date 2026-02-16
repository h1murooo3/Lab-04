import React, { useState } from 'react'
import './RegistrationForm.css'

// RegistrationForm Component
// Form with validation using controlled components and event handlers
function RegistrationForm() {
  // Form fields state
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')

  // Validation errors state
  const [nameError, setNameError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [ageError, setAgeError] = useState('')

  // Success message state
  const [success, setSuccess] = useState(false)

  // Validate name: required, min 2 characters
  const validateName = (value) => {
    if (!value.trim()) {
      return 'Name is required'
    }
    if (value.trim().length < 2) {
      return 'Name must be at least 2 characters'
    }
    return ''
  }

  // Validate email: required, valid format
  const validateEmail = (value) => {
    if (!value.trim()) {
      return 'Email is required'
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      return 'Email must be in a valid format'
    }
    return ''
  }

  // Validate age: required, must be 18+
  const validateAge = (value) => {
    if (!value.trim()) {
      return 'Age is required'
    }
    const ageNum = parseInt(value, 10)
    if (isNaN(ageNum) || ageNum < 18) {
      return 'Age must be 18 or older'
    }
    return ''
  }

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault() // Prevent default form submission

    setSuccess(false)

    // Validate all fields
    const nameErr = validateName(name)
    const emailErr = validateEmail(email)
    const ageErr = validateAge(age)

    setNameError(nameErr)
    setEmailError(emailErr)
    setAgeError(ageErr)

    // If validation fails, stop here
    if (nameErr || emailErr || ageErr) {
      return
    }

    // If valid, show success and clear form
    setSuccess(true)
    setName('')
    setEmail('')
    setAge('')
  }

  return (
    <div className="registration-form-container">
      <form onSubmit={handleSubmit} className="registration-form">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            placeholder="Name"
            value={name}
            // Validate on change
            onChange={(e) => {
              const value = e.target.value
              setName(value)
              setNameError(validateName(value))
            }}
            className={nameError ? 'error' : ''}
          />
          {nameError && <div className="error-message">{nameError}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Email"
            value={email}
            // Validate on change
            onChange={(e) => {
              const value = e.target.value
              setEmail(value)
              setEmailError(validateEmail(value))
            }}
            className={emailError ? 'error' : ''}
          />
          {emailError && <div className="error-message">{emailError}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="age">Age</label>
          <input
            type="number"
            id="age"
            placeholder="Age"
            value={age}
            // Validate on change
            onChange={(e) => {
              const value = e.target.value
              setAge(value)
              setAgeError(validateAge(value))
            }}
            className={ageError ? 'error' : ''}
          />
          {ageError && <div className="error-message">{ageError}</div>}
        </div>

        <button type="submit" className="submit-button">
          Submit
        </button>

        {success && (
          <div className="success-message">Registration successful!</div>
        )}
      </form>
    </div>
  )
}

export default RegistrationForm

