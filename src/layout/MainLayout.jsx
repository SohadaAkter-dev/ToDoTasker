    import React, { useState } from 'react';
    import { FaBarsStaggered } from "react-icons/fa6";
    import { SlClose } from "react-icons/sl";
import { Link, NavLink } from 'react-router-dom';
import { getUserDetails, logout } from '../helper/SessionHelper';

    const MainLayout = (props) => {
    let[show,setShow] = useState(false);
    let[sidebarOpen,setSidebarOpen] = useState(true);
    return (
    <div className='h-screen w-full bg-secondary bg-opacity-[0.4] p-5'>
    <div>
    <nav className='flex justify-between items-center'>
        <div className='flex gap-5 items-center'>
        {
        sidebarOpen?
        <SlClose onClick={()=>setSidebarOpen(!sidebarOpen)}  className='text-4xl font-bold capitalize text-red-600 cursor-pointer'></SlClose>
        :
        <FaBarsStaggered onClick={()=>setSidebarOpen(!sidebarOpen)} className='text-4xl font-bold capitalize text-primary cursor-pointer'></FaBarsStaggered>
        }
            <a href="" className='text-4xl font-bold capitalize text-primary items-center'>daily planner</a>
        </div>
        
        <div className='relative'>
        <div onClick={()=>setShow(!show)} className='h-[80px] w-[80px] rounded-full bg-primary cursor-pointer overflow-hidden'>
        <img src={getUserDetails()?.photo} alt="" />
        </div>
        {
            show&&
                <div className='w-[350px] text-center p-5 rounded-lg bg-tertiary right-5 top-0 absolute top-[82px]'>
        <SlClose onClick={()=>setShow(!show)} className='text-2xl font-bold capitalize text-red-600 cursor-pointer'></SlClose>
        <h1 className='text-2xl bold text-black my-2'>{getUserDetails()?.firstName + " " + getUserDetails()?.lastName}</h1>
        <div className='h-[80px] w-[80px] rounded-full bg-primary cursor-pointer mx-auto overflow-hidden'>
        <img src={getUserDetails()?.photo} alt="" />
        </div>
            <Link to="/profile" className='bg-quaternary main-btn w-full block'>Profile</Link>
            <button onClick={()=>logout()}className=' bg-secondary main-btn'>Log Out</button>
        </div>
        }
        </div>
    </nav>
    </div>
    <div className='flex justify-between'>
    <div className={` ${sidebarOpen? 'w-[30%] p-5': 'w-[0%]'}  bg-quaternary mt-2 pt-2 transition-all duaration-75 rounded-lg text-center`}>
    <NavLink to="/"className={({ isActive }) => isActive ? "text-lg text-back bold bg-tertiary block p-1 rounded-md" : "text-lg text-white   block p-1 rounded-md text-center"}>Home</NavLink>

    <NavLink to="/create-todo"className={({ isActive }) => isActive ? "text-lg text-back bold bg-tertiary block p-1 rounded-md" : "text-lg text-white  block p-1 rounded-md text-center"}>Create</NavLink>

    <NavLink to="/new-todo"className={({ isActive }) => isActive ? "text-lg text-back bold bg-tertiary block p-1 rounded-md" : "text-lg text-white  block p-1 rounded-md text-center"}>New</NavLink>

    <NavLink to="/complete-todo"className={({ isActive }) => isActive ? "text-lg text-back bold bg-tertiary block p-1 rounded-md" : "text-lg text-white  block p-1 rounded-md text-center"}>Completed</NavLink>

    <NavLink to="/cancel-todo"className={({ isActive }) => isActive ? "text-lg text-back bold bg-tertiary block p-1 rounded-md" : "text-lg text-white  block p-1 rounded-md text-center"}>Canceled</NavLink>

    <NavLink to="/progress-todo"className={({ isActive }) => isActive ? "text-lg text-back bold bg-tertiary block p-1 rounded-md" : "text-lg text-white  block p-1 rounded-md text-center"}>Progress</NavLink> 
    </div>

    <div className={` ${sidebarOpen? 'w-[68%]': 'w-[100%]'}  bg-secondary p-10 mt-2 pt-10 transition-all duaration-75 rounded-lg`}> {props.children} </div>
    </div>
    </div>
    );
    };

    export default MainLayout;