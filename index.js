const express = require("express");
const cors = require("cors")

const path = require("path")

const {open} = require("sqlite")
const sqlite3 = require("sqlite3")

const dbPath = path.join(__dirname, "dataBase.db")

const app = express()
app.use(cors())
app.use(express.json())


let db;

const initialiseDbAndServer = async () => {
    try{
        db = await open({
            filename: dbPath,
            driver: sqlite3.Database
        })

        app.listen(4000, ()=> {
            console.log("Server has started on port 4000")
        })

    } catch(e){
        console.log(e.message)
        process.exit(1)
    }

}

initialiseDbAndServer()

app.post("/login", async (request, response) => {
    const {email, password} = request.body 
    const userQuery = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}';`

    const user = await db.get(userQuery)
    db.get(userQuery)

    if(user){
        response.send({message: "Login success", user: user})
    } else {
        response.send({message: "Invalid credentials"})
    }
})

//Get Jobs 
app.get('/jobs', async (request, response) => {
    const getJobsQuery = `SELECT * FROM jobs;`
    const jobs = await db.all(getJobsQuery)
    response.send(jobs)
})

//POST create a job
app.post('/jobs', async (request, response) => {
    try{
    const {title,description,requirements,salary_min,salary_max,job_type,company_id,posted_by} = request.body 
    const createJobQuery = `INSERT INTO jobs(title,description,requirements,salary_min,salary_max,job_type,company_id,posted_by)
    VALUES('${title}','${description}','${requirements}','${salary_min}','${salary_max}','${job_type}','${company_id}','${posted_by}');`
    await db.run(createJobQuery)
    response.send("Created Job Successfully")
    } catch(e){
        console.log(e.message)
        response.status(500).send(e.message)
    }
})

//POST apply for job 
app.post('/applications', async (request, response) => {
    const {candidate_id, job_id} = request.body 

    const applyQuery = `INSERT INTO applications(candidate_id, job_id, status)
    VALUES(${candidate_id},${job_id}, "Applied");
    `

    await db.run(applyQuery)
    response.send({message:"Applied Successfully"})
    
})

//PUT update application status 
app.put('/applications/:id/status', async (request, response) => {
    try{
        const {id} = request.params 
        const {status} = request.body 

        const updateQuery = `
        UPDATE applications SET status = '${status}' WHERE application_id = ${id}
        `

        await db.run(updateQuery) 
        response.send("Application Status Updated Successfully")
    } catch(e){
        console.log(e.message) 
        response.send(e.message)
    }
})

//Using GET Candidates Profile 
app.get('/candidates/:id', async (request, response) => {
    try{
        const {id} = request.params 
        const getCandidateQuery = `
        SELECT * FROM candidate_profiles WHERE profile_id = ${id}
        `

        const candidate = await db.get(getCandidateQuery)
        response.send(candidate) 

    } catch(e) {
        console.log(e.message)
        response.send(e.message)
    }
})

//using GET recruitement analytics 
app.get('/dashboard/summary', async (request,response) => {
    try{
        const totalJobQuery = `SELECT COUNT(*) AS totalJobs FROM jobs;`
        const totalApplicationsQuery = `SELECT COUNT(*) AS totalApplications FROM applications;`
        const appliedQuery = `SELECT COUNT(*) AS applied FROM applications WHERE status = "Applied";`
        const shortlistQuery = `SELECT COUNT(*) AS shortlisted FROM applications WHERE status = "Shortlisted";`
        const interviewQuery = `SELECT COUNT(*) AS interview FROM applications WHERE status = "Interview";`
        const selectedQuery = `SELECT COUNT(*) AS selected FROM applications WHERE status = "Selected";`
        const rejectedQuery = `SELECT COUNT(*) AS rejected FROM applications WHERE status = "rejected";`
        const totalJobs = await db.get(totalJobQuery)
        const totalApplications = await db.get(totalApplicationsQuery)
        const applied = await db.get(appliedQuery)
        const Shortlisted = await db.get(shortlistQuery)
        const interview = await db.get(interviewQuery)
        const selected = await db.get(selectedQuery)
        const rejected = await db.get(rejectedQuery)

        response.send({
            total_jobs: totalJobs.totalJobs,
            total_applications: totalApplications.totalApplications,
            applied: applied.applied,
            Shortlisted: Shortlisted.Shortlisted,
            interview: interview.interview,
            selected: selected.selected,
            rejected: rejected.rejected

        })


    } catch(e){
        console.log(e.message)
        response.send(e.message)
    }
})

app.get("/job/:id", async (request, response) => {
    const {id} = request.params 
    const getJobsQuery = `SELECT * FROM jobs WHERE job_id = ${id};`

    const job = await db.get(getJobsQuery) 
    response.send(job)
})

app.put('/candidate_profiles/:id', async (request,response)=>{
    const {id} = request.params 
    const {skills,experience,resume_url} = request.body 

    const query = `
    UPDATE candidate_profiles SET skills = '${skills}',
    experience = '${experience}',
    resume_url = '${resume_url}'
    WHERE profile_id = '${id}';
    `

    await db.run(query)
    response.send({message: "Profile Updated"})
})

app.get('/applications/:candidateId', async (request, response) => {
    const {candidateId} = request.params 

    const query = `SELECT * FROM applications WHERE  candidate_id = ${candidateId};`

    const applications = await db.all(query) 
    response.send(applications)
})