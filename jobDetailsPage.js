import React, {useState, useEffect} from 'react' 
import {useParams} from 'react-router-dom'
import './index.css'

const JobDetailsPage = () => {
    const [job,setJobs] = useState({})
    const {id} = useParams()

    useEffect(() => {
        const getJob = async () => {
            const response = await fetch(`http://localhost:4000/job/${id}`)
            const data = await response.json()
            console.log(data) 
            setJobs(data)
        }
        getJob()
    },[id])

    const applyJob = async () => {
        const response = await fetch("http://localhost:4000/applications",{
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({candidate_id:1,
                job_id:id
            })
        })
        const data = await response.json()
        console.log(data)
        
        alert("applied Successfully")
    }

    

    return (
        
            < div className='job_details_page'>
                <>
               <h1 className='title'>Job Title: {job.title}</h1>
               
                <p className='text'> Description: {job.description}</p>
                <p className='text'>Requirements: {job.requirements}</p>
                <p className='text'>Minimum Salary: {job.salary_min}</p>
                <p className='text'>Maximum Salary: {job.salary_max}</p>
                <p className='text'>Location: {job.location}</p>
                <p className='text'>{job.job_type}</p>
                </>
                <button onClick = {applyJob}>Apply</button>
            </div>
            
        
    )
}

export default JobDetailsPage