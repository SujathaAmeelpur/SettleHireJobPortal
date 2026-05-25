import React, {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import './index.css'

const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()
    const handleLogin = async (e) => {
        e.preventDefault() 

            const response = await fetch("http://localhost:4000/login", {
                method: "POST",
                headers: {
                    "content-type": "application/json"
                },
                body: JSON.stringify({email:email, password:password})
            })
            const data = await response.json()
            if (response.ok){
                localStorage.setItem("users", JSON.stringify(data.user))

                if (data.user.role === "candidate"){
                    navigate("/candidate-dashboard")
                }else if (data.user.role === "recruiter"){
                    navigate("/recruiter-dashboard")
                } else if (data.user.role === "company admin"){
                    navigate("/adim-dashboard")
                }
                else{
                    alert("unknown role")
                }
            } else{
                alert (data.message)
            }
        
    }

    return (
        <div className='login-page'>
            <h1>Login</h1>
            <form onSubmit = {handleLogin} className='login-form'>
                <input type = "email" placeholder='Email' value = {email} onChange = {(e) => setEmail(e.target.value)} />
                <input type = "password" placeholder='Password' value = {password} onChange={(e) => setPassword(e.target.value)} />
                <button type = "submit">Login</button>
            </form>
        </div>
    )

}

export default Login