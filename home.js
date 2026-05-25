import React from 'react'
import {Link} from 'react-router-dom'
import './index.css'

const Home = () => {
    return (
    <div className='home-container'>
        <nav className='navbar'>
            <p className='app-name'>SETTLEHIRE</p>
            <Link to = "/login">
            <button>Login</button>
            </Link>
        </nav>
        <hr/>
        <h1>Get Hire and Get Settle.</h1>
        <h6>Find Your Right Job Here</h6>
        <Link to = "/jobs">
        <button className='button'>View Jobs</button>
        </Link>
        
    </div>
    )


}
export default Home