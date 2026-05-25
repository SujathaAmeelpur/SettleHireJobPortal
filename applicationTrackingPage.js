import React, {useState, useEffect} from 'react'
import './index.css'

const ApplicationTrackingPage = () => {
    const [applications, setApplications] = useState([])
    
    useEffect(() => {
        getStatus()
    },[])

    const getStatus =async () => {
        const response = await fetch("http://localhost:4000/applications/1") 
        const data = await response.json()
       setApplications(data)
    }

    return (
        <div className='applivation-tracking-container'>
            <h1 className='heading'>Application Tracking </h1>
            {applications.map(application => (
                <div className='list-item' key = {application.application_id}>
                    <h3>Job: {application.job_id}</h3>
                    <h3>Status: {application.status}</h3>
                </div>
            ))}
        </div>
    )
}

export default ApplicationTrackingPage