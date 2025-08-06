import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { createTodo } from '../API/Api';
import { useNavigate } from 'react-router-dom';

const CreateTodo = () => {
const navigate = useNavigate()
const [title, setTitle] = useState('');
const [description, setDescription] = useState('');
const [errors, setErrors] = useState({ title: '', description: '' });
const [message, setMessage] = useState('');

const handleTitleChange = (e) => {
const value = e.target.value;
setTitle(value);
setErrors((prevErrors) => ({
...prevErrors,
title: value ? '' : 'Title is required'
}));
};

const handleDescriptionChange = (e) => {
const value = e.target.value;
setDescription(value);
setErrors((prevErrors) => ({
...prevErrors,
description: value ? '' : 'Description is required'
}));
};

const handleSubmit = () => {
if (!title || !description) {
setErrors({
    title: title ? '' : 'Title is required',
    description: description ? '' : 'Description is required'
});
return;
}

else{
createTodo(title,description)
.then((response)=>{
    if(response===true){
        navigate('/new-todo')
    }
    else{
        toast.error("something went wrong")
    }
}) 
    // Success message
setMessage('Todo created successfully!');
setTitle('');
setDescription('');
setErrors({ title: '', description: '' });
}
};

return (
<div>
<h1 className='text-center text-2xl text-black font-bold mb-8'>Create Todo</h1>
<div className='w-[500px] mx-auto mt-5 p-10 bg-white rounded-lg bg-opacity-[.3]'>
    <input
        className={`w-full rounded-lg outline-none w-full p-2 ${errors.title ? 'border-red-500' : ''}`}
        type="text"
        placeholder='Title'
        value={title}
        onChange={handleTitleChange}
    />
    {errors.title && <p className="text-sm mt-1">{errors.title}</p>}
    <textarea
        placeholder='Description'
        className={`rounded-lg outline-none w-full p-2 mt-5 ${errors.description ? 'border-red-500' : ''}`}
        value={description}
        onChange={handleDescriptionChange}
    ></textarea>
    {errors.description && <p className="text-sm mt-1">{errors.description}</p>}
    <button
        className='w-full p-2 my-2 rounded-md bg-tertiary text-black mt-4'
        onClick={handleSubmit}
        // disabled={!title || !description}
    >
        Create Todo
    </button>
    {message && <p className="text-green-800 font-bold text-center mt-4">{message}</p>}
</div>
</div>
);
};

export default CreateTodo;
