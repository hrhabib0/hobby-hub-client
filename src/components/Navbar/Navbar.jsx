import React, { use, useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../../context/AuthContext';
import Swal from 'sweetalert2';

const Navbar = () => {

    const { user, signOutUser } = use(AuthContext)
    const [theme, setTheme]=useState('light');
    useEffect(()=>{
        document.documentElement.setAttribute('data-theme', theme);
    },[theme])
    const handleToggleTheme = ()=>{
        setTheme(prev=>(prev==='light'?'dark':'light'));
    }
    const handleSignOut = () => {
        signOutUser()
            .then(() => {
                Swal.fire({
                    title: 'Success!',
                    text: "logOut successfully!",
                    icon: 'success',
                    confirmButtonText: 'Ok'
                })
            }).catch(error => {
                // console.log(error)
                Swal.fire({
                    title: 'error!',
                    text: error.message || "something went wrong",
                    icon: 'error',
                    confirmButtonText: 'Ok'
                })
            })
    }
    const menuLinks =
        <>
            <li><NavLink to={'/'} className={({ isActive }) => isActive ? 'text-white bg-red-600' : ''}>Home</NavLink></li>
            <li><NavLink to={'/all-groups'} className={({ isActive }) => isActive ? 'text-white bg-red-600' : ''}>All Groups</NavLink></li>
            <li><NavLink to={'/create-group'} className={({ isActive }) => isActive ? 'text-white bg-red-600' : ''}>Create Group</NavLink></li>
            <li><NavLink to={'/my-group'} className={({ isActive }) => isActive ? 'text-white bg-red-600' : ''}>My Group</NavLink></li>

        </>
    return (
        <div className="max-w-7xl mx-auto navbar bg-base-100">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {
                            menuLinks
                        }
                    </ul>
                </div>
                <Link to={'/'} className="text-xl font-bold">Hobby<span className='text-2xl text-purple-500'>Hub</span></Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {
                        menuLinks
                    }
                </ul>
            </div>
            <div className="navbar-end">
                <div className='mr-5'>
                    <input type="checkbox" onClick={handleToggleTheme} value="synthwave" className="toggle theme-controller" />
                </div>

                {
                    user ?
                        <>
                            <div className='flex items-center gap-4'>
                                <img className='w-12 h-12 rounded-full cursor-pointer' src={user.photoURL} alt="" title={user.displayName} />
                                <a className='btn btn-soft btn-primary' onClick={handleSignOut}> Log Out </a>
                            </div>
                        </> :

                        <Link to={'/sign-in'} className="btn btn-soft btn-primary">Log In</Link>}


            </div>
        </div>
    );
};

export default Navbar;