    import React, { useState } from 'react';
    import { FaEye, FaEyeSlash } from 'react-icons/fa'; // Importing eye icons
import { RegistrationRequest } from '../API/Api';
import { Link, useNavigate } from 'react-router-dom';
const Registration = () => {
        const navigate = useNavigate();
    const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
    });

    const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
    });

    const [showPassword, setShowPassword] = useState(false); // State for showing password

    const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validateField(name, value);
    };

    const validateField = (name, value) => {
    let error = '';

    switch (name) {
    case 'firstName':
    error = value.trim() === '' ? 'First name is required' : '';
    break;
    case 'lastName':
    error = value.trim() === '' ? 'Last name is required' : '';
    break;
    case 'email':
    error = !/\S+@\S+\.\S+/.test(value) ? 'Email is invalid' : '';
    break;
    case 'password':
    error = value.length < 6 ? 'Password must be at least 6 characters' : '';
    break;
    default:
    break;
    }

    setErrors(prevErrors => ({ ...prevErrors, [name]: error }));
    };

    const handleSubmit = (e) => {
    e.preventDefault();
    const { firstName, lastName, email, password } = formData;
    validateField('firstName', firstName);
    validateField('lastName', lastName);
    validateField('email', email);
    validateField('password', password);

    if (!errors.firstName && !errors.lastName && !errors.email && !errors.password) {
    // console.log('Form submitted:', formData);
        let photo = "https://cdn.vectorstock.com/i/500p/08/19/gray-photo-placeholder-icon-design-ui-vector-35850819.jpg"

    RegistrationRequest(firstName, lastName, email,password,photo)
    .then((result) =>{
        if(result === true){
        navigate('/login')
    }
    else{
        setErrors(prevErrors => ({ ...prevErrors, email: 'Email already exists' }));    }
    })
    }
    };

    return (
    <div className='flex justify-center items-center h-screen'>
    <div>
    <h1 className='text-3xl text-center mb-4 text-primary font-bold'>
    Welcome To Our Planet Please <span className='text-secondary'>Registration</span>
    </h1>
    <form onSubmit={handleSubmit}>
    <div>
        <input
            type="text"
            name="firstName"
            placeholder='First name'
            value={formData.firstName}
            onChange={handleChange}
        />
        {errors.firstName && <p className='text-red-500'>{errors.firstName}</p>}
    </div>
    <div>
        <input
            type="text"
            name="lastName"
            placeholder='Last name'
            value={formData.lastName}
            onChange={handleChange}
        />
        {errors.lastName && <p className='text-red-500'>{errors.lastName}</p>}
    </div>
    <div>
        <input
            type="email"
            name="email"
            placeholder='Enter your email'
            value={formData.email}
            onChange={handleChange}
        />
        {errors.email && <p className='text-red-500'>{errors.email}</p>}
    </div>
    <div className='relative'>
        <input
            type={showPassword ? 'text' : 'password'} // Toggle type based on state
            name="password"
            placeholder='Enter your password'
            value={formData.password}
            onChange={handleChange}
        />
        <span 
            className='absolute right-2 top-5 cursor-pointer' 
            onClick={() => setShowPassword(!showPassword)} // Toggle showPassword state
        >
            {showPassword ? <FaEye />  : <FaEyeSlash />} {/* Toggle icon */}
        </span>
        {errors.password && <p className='text-red-500'>{errors.password}</p>}
    </div>
    <button type="submit" className='mt-4'>Submit</button>
    <Link to="/login" className='w-full p-2 my-2 rounded-md bg-secondary text-white block text-center'>Login</Link>
    <Link to="/registration" className="w-full p-2 my-2 rounded-md bg-red-800 text-white block text-center">Forgot Password</Link>
    </form>
    </div>
    </div>
    );
    };

    export default Registration;
