import React from 'react'
import { useParams } from 'react-router-dom'
import './index.css'

const CandidateDashboard = () => {

    const {id} = useParams

    const onAddDetails = async () => {
        const response = await fetch("http://localhost:4000/candidate_profiles/:id", {
            method: "PUT",
            headers: {"content-type" : "application/json"},
            body: JSON.stringify({user_id:id})
        })

        const data = await response.json() 
        console.log(data)
        alert("Profile Saved Successfully")

    }


    return (
        <div className='profile-container'>
            <h1 className='heading'>Candidate Profile</h1>
            <input className='text' placeholder='Skills' />
            <input className='text' placeholder='Experience' />
            <input className='text' placeholder='Resume URL' />
            <button type = "submit" onClick={onAddDetails}>Save Profile</button>
        </div>
    )
}

export default CandidateDashboard