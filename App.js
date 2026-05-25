import {Routes,Route} from 'react-router-dom'
import JobListingPage from './components/JobListingPage'
import JobDetailsPage from './components/JobDetailsPage'
import CandidateDashboard from './components/CandidateDashboard'
import RecruiterDashboard from './components/RecruiterDashboard'
import ApplicationTrackingPage from './components/ApplicationTrackingPage'
import Login from './components/Login'
import Home from './components/Home'
import ApplyJobPage from './components/ApplyJobPage'
import './App.css';

function App() {
  return (
    <Routes>
      <Route path = "/" element = {<Home />} />
      <Route path = "/login" element = {<Login/>} />
      <Route path = "/jobs" element = {<JobListingPage />} />
      <Route path = "/job/:id" element = {<JobDetailsPage/>} />
      <Route path = "/candidate-dashboard" element = {<CandidateDashboard/>} />
      <Route path = "/recruiter-dashboard" element = {<RecruiterDashboard/>} /> 
      <Route path = "/application-tracking" element = {<ApplicationTrackingPage/>} />
      <Route path = "/applications" element = {<ApplyJobPage/>} />

    </Routes>
  )
  
}

export default App;
