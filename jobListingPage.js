import React, {useEffect, useState} from 'react'
import {Link} from 'react-router-dom'
import './index.css'

const JobListingPage = () => {
    const [jobs, setJobs] = useState([])

    const fetchJobs = async () => {
        try {
            const response = await fetch("http://localhost:4000/jobs")
            const data = await response.json()
            console.log(data)
            setJobs(data)

        } catch(e){
            console.log("Error Fetching Jobs:", e)

        }
    }

    useEffect(() => {
        fetchJobs()
    },[])

    return (
        <div className='jobs-list-container'>
            <h1>Job Listings</h1>
            {jobs.length ===0 ? (<p>No Jobs Found</p>) : (
                jobs.map((job) => (
                    <Link key = {job.job_id} to = {`/job/${job.job_id}`}>
                    <div className='job-item' key = {job.job_id}>
                        <h2>{job.title}</h2>
                         
                    </div>
                    </Link>
                ))
            )}
        </div>
    )

}

export default JobListingPage