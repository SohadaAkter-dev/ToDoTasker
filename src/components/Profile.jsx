import React, { useEffect, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { getProfileDetails, getProfileUpate } from '../API/Api';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const navigate = useNavigate()
const [profileImage, setProfileImage] = useState("");
const [firstName, setFirstName] = useState('');
const [lastName, setLastName] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [errors, setErrors] = useState({});
const [showPassword, setShowPassword] = useState(false); 

// Validation functions
const validateEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const validatePassword = (value) => value.length >= 8;

// Real-time validation handlers
const handleFirstNameChange = (e) => {
const value = e.target.value;
setFirstName(value);
setErrors((prevErrors) => ({ ...prevErrors, firstName: value.trim() === '' ? 'First name is required.' : '' }));
};

const handleLastNameChange = (e) => {
const value = e.target.value;
setLastName(value);
setErrors((prevErrors) => ({ ...prevErrors, lastName: value.trim() === '' ? 'Last name is required.' : '' }));
};

const handleEmailChange = (e) => {
const value = e.target.value;
setEmail(value);
setErrors((prevErrors) => ({ ...prevErrors, email: validateEmail(value) ? '' : 'Please enter a valid email address.' }));
};

const handlePasswordChange = (e) => {
const value = e.target.value;
setPassword(value);
setErrors((prevErrors) => ({ ...prevErrors, password: validatePassword(value) ? '' : 'Password must be at least 8 characters long.' }));
};

// Convert image to base64 function
const convertToBase64 = (file) => {
return new Promise((resolve, reject) => {
const fileReader = new FileReader();
fileReader.readAsDataURL(file);
fileReader.onload = () => {
    resolve(fileReader.result);
};
fileReader.onerror = (error) => {
    reject(error);
};
});
};

// Handle image change
const handleImageChange = async (e) => {
const file = e.target.files[0]; 
convertToBase64(file)
.then((result)=>{
    setProfileImage(result)
})
.catch((error)=>{
    toast.error("error")
})
};

const togglePasswordVisibility = () => setShowPassword(!showPassword);

const handleSubmit = () => {
    if(firstName&&lastName&&password){
        getProfileUpate(email,password,firstName,lastName,profileImage)
        .then((result)=>{
            if(result===true){
                toast.success("success")
            navigate("/")
            }
            else{

            toast.error("error")
            }
        })
    }
    else{
        toast.error("Please fill all the fields")
    }
// const newErrors = {
//     firstName: firstName.trim() === '' ? 'First name is required.' : '',
//     lastName: lastName.trim() === '' ? 'Last name is required.' : '',
//     email: validateEmail(email) ? '' : 'Please enter a valid email address.',
//     password: validatePassword(password) ? '' : 'Password must be at least 8 characters long.', 
// };

// setErrors(newErrors);
// const hasErrors = Object.values(newErrors).some((error) => error !== '');
// if (!hasErrors) {
// toast.success('Profile updated successfully!');
// }
};

const profile = useSelector((state) => state.profile.profile);

useEffect(() => {
getProfileDetails().then(() => {
setFirstName(profile?.firstName);
setLastName(profile?.lastName);
setEmail(profile?.email);
setPassword(profile?.password);
setProfileImage(profile?.profileImage);
});
}, [profile?.firstName, profile?.lastName, profile?.email, profile?.profileImage, profile?.password]);

return (
<div>
<div className='mb-5 border-b border-primary justify-items-center'>
    <h1 className='text-4xl text-primary font-bold mb-5'>Update Profile</h1>
    <img src={profileImage?profileImage : profile?.profilePicture} className='w-[200px] h-[200px] rounded-full mb-5 my-2' alt="Profile" />
</div>
<div className='w-[400px] mx-auto'>
    <input 
        type="file" 
        className='border px-5 py-2 w-full md-5 outline-none rounded-lg cursor-pointer mb-5 object-fill	' 
        onChange={handleImageChange} 
    />
    <input 
        type="text" 
        placeholder='First Name' 
        className={`border px-5 py-2 w-full md-5 outline-none rounded-lg mb-2 ${errors.firstName ? 'border-red-500' : ''}`} 
        onChange={handleFirstNameChange} 
        value={firstName}
    />
    {errors.firstName && <p className="text-sm mb-2">{errors.firstName}</p>}
    <input 
        type="text" 
        placeholder='Last Name' 
        className={`border px-5 py-2 w-full md-5 outline-none rounded-lg mb-2 ${errors.lastName ? 'border-red-500' : ''}`} 
        onChange={handleLastNameChange} 
        value={lastName}
    />
    {errors.lastName && <p className="text-sm mb-2">{errors.lastName}</p>}
    <input  
    readOnly
        type="email" 
        placeholder='Email address' 
        className={`border px-5 py-2 w-full md-5 outline-none rounded-lg mb-2 ${errors.email ? 'border-red-500' : ''}`} 
        onChange={handleEmailChange} 
        value={email}
    />
    {errors.email && <p className="text-sm mb-2">{errors.email}</p>}
    
    <div className='relative'>
        <input 
            type={showPassword ? 'text' : 'password'} 
            placeholder='Password' 
            className={`border px-5 py-2 w-full md-5 outline-none rounded-lg mb-2 ${errors.password ? 'border-red-500' : ''}`} 
            onChange={handlePasswordChange} 
            value={password}
        />
        <div
            className="absolute right-3 top-3 cursor-pointer text-gray-600"
            onClick={togglePasswordVisibility}
        >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
        </div>
    </div>
    {errors.password && <p className="text-sm mb-2">{errors.password}</p>}
    
    <button className='py-2 bg-primary text-white w-full' onClick={handleSubmit}>Update</button>
</div>
</div>
);
};

export default Profile;
