import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

function Navbar() {
    const navigate = useNavigate()
    return (
        <div className='flex justify-between  items-center py-4'>
            <h1 className='text-2xl uppercase' onClick={()=>navigate('/')}>Abhishek Dev.</h1>
            <div className="flex">
                <Link to='/about' className='p-3 uppercase'>About us</Link>
                <Link to='/projects' className='p-3 uppercase'>Projects</Link>

                <NavLink to='/resume' className='p-3 uppercase'>Resume</NavLink>
                <NavLink to='/contact' className='p-3 uppercase'>Contact us</NavLink>
            </div>
        </div>
    )
}

export default Navbar