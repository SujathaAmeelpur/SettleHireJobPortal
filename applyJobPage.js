import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import './index.css'

const ApplyJobPage = () => {
    const [profile, setProfile] = useState({})
    const {id} = useParams

    useEffect(() => {
        getProfile()
    },[])

    const getProfile = async () => {
        const response = await fetch("http://localhost:4000/candidates/1")
        const data = await response.json()
        setProfile(data)
    }
    
    const applyJob = async ()=>{
        const response = await fetch("http://localhost:4000/applications",{
            method: "POST",
            headers: {"content-type": "application/json"},
            body: JSON.stringify({candidate_id:1, job_id:id})
        })
        const data = await response.json()
        alert(data.message)
    }


    return (
        <div className='apply-jobs-container'>
            <h1>Apply Job</h1>
            <p>Skills: {profile.skills}</p>
            <p>Experience: {profile.experience}</p>
            <p>Resume: {profile.resume_url}</p>
            <button onClick={applyJob}>Submit Application</button>
        </div>
    )
}

export default ApplyJobPage