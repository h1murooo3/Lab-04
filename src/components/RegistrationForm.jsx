import React, { useState } from 'react'
import './RegistrationForm.css'

function RegistrationForm() {
  // State for form fields
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')

  // State for errors
  const [nameError, setNameError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [ageError, setAgeError] = useState('')

  // State for success message
  const [success, setSuccess] = useState(false)

  // Validation functions
  const validateName = (value) => {
    if (!value.trim()) {
      return 'Name is required'
    }
    if (value.trim().length < 2) {
      return 'Name must be at least 2 characters'
    }
    return ''
  }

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
    // Prevent default form submission (using synthetic event object)
    e.preventDefault()

    // Clear previous success message
    setSuccess(false)

    // Validate all fields
    const nameErr = validateName(name)
    const emailErr = validateEmail(email)
    const ageErr = validateAge(age)

    // Set errors
    setNameError(nameErr)
    setEmailError(emailErr)
    setAgeError(ageErr)

    // If validation fails, prevent submission
    if (nameErr || emailErr || ageErr) {
      return
    }

    // If validation passes, show success message and clear form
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

