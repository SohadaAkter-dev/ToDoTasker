import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { todoListByStatus } from '../API/Api';
import { deleteAlert, updateAlert } from '../helper/AlertHelper';

const ProgressTodo = () => {
    useEffect(()=>{
        todoListByStatus("progress")
    },[])

    const progressTodos = useSelector((state)=>state.todo.progressTodos)
    console.log(progressTodos)

    const handleDeleteTodo=(id)=>{
        deleteAlert(id) 
        .then((result)=>{
            if(result){
                todoListByStatus("progress")
            }
        })
    }

    const handleUpdateTodo=(id,status)=>{
        updateAlert(id,status) 
        .then((result)=>{
            if(result){
                todoListByStatus("progress")
            }
        })
    }

    return ( 
        <div className='flex justify-between flex-wrap gap-y-8'>

            {
                progressTodos.map((item,i)=>{
        return(
       <div key={i} className='p-6 w-[32%] bg-white rounded-lg'>
        <h2 className='text-lg font-bold'>{item.title}</h2>
        <p className='font-bold text-base text-black my-2 text-justify border border-secondary p-2 rounded-lg border-opacity-[.2]'>Details: <span className='font-normal'>{item.description}</span></p>
        <h3 className='font-bold text-base'> Status: <span className='text-green-500'>{item.status}</span></h3>
        <div className=' mt-3 items-center'>
            <div className='w-50% flex gap-3 '>
                <button onClick={()=>handleUpdateTodo(item._id,item.status)} className='w-full px-5 py-1 bg-tertiary text-black rounded-lg '>Update</button>
                <button onClick={()=>handleDeleteTodo(item._id)} className='w-full px-5 py-1 bg-red-500 text-white rounded-lg'>Delete</button>
            </div>
            <div className='mx-auto mt-2'>
            <p className='font-bold text-base text-black my-2 text-justify	'>Date: <span className='font-normal'>{item.createdDate
}</span></p>
            </div>
        </div>
        </div>
                    )
                })
            }

        </div>
    );
};

export default ProgressTodo;