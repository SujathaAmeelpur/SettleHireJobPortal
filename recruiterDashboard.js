import React, {useState} from 'react'
import './index.css'

const RecruiterDashboard = () => {
    const [title, setTitle] = useState("")
    const [requirements, setRequirements] = useState("") 
    const [salaryMin, setSalaryMin] = useState("")
    const [salaryMax, setSalaryMax] = useState("")
    
    const postJob = async () => {
        await fetch("http://localhost:4000/jobs", {
            method: "POST",
            headers: {"content-type": "application/json"},
            body: JSON.stringify({
                title,requirements,salary_min: salaryMin, salary_max: salaryMax
            })
        })
        alert("Job Posted Successfully")
    }

    return (
        <div className='dashboard'>
        <h1 className='main-heading'>Recruiter Dashboard</h1>
        <div className='bg-container'>
            
            <form className='job-form'>
                <h6>Post New Jobs Here</h6>
                <div className='container'>
            <input type = "text" placeholder='job Title'
            onChange = {(e) => setTitle(e.target.value)}
            />
            <input
            placeholder='Requirements'
            onChange={(e) => setRequirements(e.target.value)}
            />
            <input
            placeholder='Minimum Salary'
            onChange={(e) => setSalaryMin(e.target.value)}
            />
            <input
            placeholder='Maximum Salary'
            onChange={(e) => setSalaryMax(e.target.value)}
            />
            <button>Post New Job</button>
            </div>
            
            </form>
            <div className='job-updates'>
             
            <h1 className='results'>Total Jobs</h1>

            <h1 className='results'>Total Applications</h1>
            <h1 className='results' >Selected</h1>
            <button>Update Status</button>
            </div>
        </div>
        </div>
    )
}

export default RecruiterDashboard