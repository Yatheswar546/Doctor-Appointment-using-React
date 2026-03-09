import { useState } from 'react'
import axios from 'axios';
import './App.css'

function App() {

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [doctor, setDoctor] = useState("");
  const [mode, setMode] = useState("");
  const [dateTime, setDateTime] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await axios.post("https://jsonplaceholder.typicode.com/posts", {
        firstName,
        lastName,
        email,
        doctor,
        mode,
        dateTime,
      });

      setSuccess(true);
    } catch (error) {
      console.log("Error booking appointment", error);
    }

    setLoading(false);
  };

  const handleCancel = () => {
    setSuccess(false);

    setFirstName("");
    setLastName("");
    setEmail("");
    setDoctor("");
    setMode("");
    setDateTime("");
  }

  if(loading){
    return <h2>Scheduling the appointment</h2>;
  }

  if(success){
    return(
      <div className='success-box'>
        <h2>Appointment booked successfully</h2>
        <button onClick={handleCancel}>Cancel Appointment</button>
      </div>
    );
  }

  return (
    <div className='container'>
      <h1>Book a Session</h1>
      <p>Fill in the form below to book a virtual session with your doctor</p>

      <h3 className='section'>Basic Info</h3>

      <form onSubmit={handleSubmit}>

        <div className='input-group'>
          <label>First Name </label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>

        <div className='input-group'>
          <label>Last Name </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <div className='input-group'>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <h3>Doctor</h3>

        <select
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
        >
          <option value="">Select your doctor</option>
          <option value="Dr. John Hopkins">Dr. John Hopkins</option>
          <option value="Dr. Sarah Smith">Dr. Sarah Smith</option>
          <option value="Dr. Michael Lee">Dr. Michael Lee</option>
        </select>

        {doctor && (
          <>
            <h3>Where?</h3>

            <div>
              <input
                type="radio"
                value="Google Meet"
                checked={mode === "Google Meet"}
                onChange={(e) => setMode(e.target.value)}
              />
              <label>Google Meet</label>
            </div>

            <div>
              <input
                type="radio"
                value="Phone"
                checked={mode === "Phone"}
                onChange={(e) => setMode(e.target.value)}
              />
              <label>Phone</label>
            </div>

            <h3>When?</h3>

            <input
              type="datetime-local"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
            />
          </>
        )}

        <br /><br />

        <button type="submit">Confirm Booking</button>

      </form>

    </div>
  );
}

export default App
