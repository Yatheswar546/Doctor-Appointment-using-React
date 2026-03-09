# Doctor Appointment Booking App (React)

## Introduction

This is a simple React application that allows users to book a virtual appointment with a doctor.
The user fills in their basic information, selects a doctor, chooses the meeting mode, and schedules the appointment date and time.

When the user confirms the booking, the application sends the form data to a mock API using Axios.
During the API request a loading message is shown, and once the request is successful the user sees a confirmation screen with an option to cancel the appointment.

This project focuses mainly on implementing core React concepts such as state management, form handling, conditional rendering, and API calls.

---

## Project Workflow

### 1. Page Load

When the application loads, the user sees the appointment booking form.

The form contains:

* First Name
* Last Name
* Email
* Doctor selection dropdown
* Confirm Booking button

---

### 2. Doctor Selection

Once a doctor is selected from the dropdown, additional fields appear.

These fields allow the user to choose:

* Meeting Mode (Google Meet or Phone)
* Appointment Date and Time

This behavior is implemented using conditional rendering.

---

### 3. Confirm Booking

When the user clicks **Confirm Booking**:

* The page does not refresh
* The form data is sent to a mock API
* A loading message appears while the API request is being processed

API used:
https://jsonplaceholder.typicode.com/posts

---

### 4. Booking Success

If the API request is successful, the form disappears and a success message is displayed.

The user sees:

* Appointment booked successfully
* Cancel appointment button

---

### 5. Cancel Appointment

When the user clicks **Cancel appointment**, the application resets and the booking form is shown again.

---

## Main Concepts Used

This project was built using several important React concepts:

### React Fundamentals

* Functional Components
* JSX
* Component structure

### React Hooks

* useState for managing application state

### Form Handling

* Controlled components
* Handling input changes
* Form submission handling

### Conditional Rendering

Used to dynamically display UI elements such as:

* Additional form fields
* Loading screen
* Success message

### API Integration

* Axios library for making HTTP requests
* POST request using axios.post()

### Asynchronous JavaScript

* async / await for handling API calls

### Event Handling

* onChange
* onSubmit
* onClick

### UI Components Used

* Text Inputs
* Dropdowns
* Radio Buttons
* DateTime input
* Buttons

---

## Technologies Used

* React
* JavaScript
* Vite
* Axios
* HTML
* CSS

---

## Project Setup

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the browser and navigate to:

```
http://localhost:5173
```

---

## Future Improvements

Some improvements that can be added later:

* Better UI styling
* Form validation
* Multiple doctors with different time slots
* Backend integration with a real database
* User authentication
* Appointment history tracking

---

## Learning Outcome

This project helps in understanding how React applications manage user input, handle asynchronous operations, and update the UI dynamically based on application state.
