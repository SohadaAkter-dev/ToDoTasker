import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { resetPasswordRequest } from '../API/Api';
import { getEmail, getOTP } from '../helper/SessionHelper';

const NewPassword = () => {
const navigate = useNavigate();
const [password, setPassword] = useState('');
const [isValidPassword, setIsValidPassword] = useState(false); // Start with false to ensure validation
const [showPassword, setShowPassword] = useState(false);

// Updated password validation function to check for both length and non-empty value
const validatePassword = (value) => {
return value.length >= 8 && value.trim() !== '';
};

const handlePasswordChange = (e) => {
const newPassword = e.target.value;
setPassword(newPassword);
setIsValidPassword(validatePassword(newPassword)); // Validate the password
};

const togglePasswordVisibility = () => {
setShowPassword(!showPassword);
};

const handleConfirmClick = () => {
if (!isValidPassword) {
toast.error("Password is invalid. Please try again.");
} else {
resetPasswordRequest(getEmail(), getOTP(), password)
    .then((response) => {
        if (response === true) {
            navigate("/login");
            toast.success("Password set successfully!");
            localStorage.clear(getEmail(),getOTP())
        }
    });
}
};

return (
<div className='h-screen w-full flex justify-center items-center bg-secondary'>
<div className='p-9 relative'>
    <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        value={password}
        onChange={handlePasswordChange}
        className={`block w-[700px] p-2 rounded-md outline-none ${!isValidPassword ? 'border-red-500' : 'border-green-500'}`}
    />
    {/* Eye icon for toggling password visibility */}
    <div
        className="absolute right-12 top-14 transform -translate-y-1/2 cursor-pointer"
        onClick={togglePasswordVisibility}
    >
        {showPassword ? <FaEye /> : <FaEyeSlash />}
    </div>

    {/* Real-time validation message */}
    {!isValidPassword && (
        <p className="text-black text-sm mt-1">
            Password must be at least 8 characters long.
        </p>
    )}

    <button
        className={`w-[200px] justify-items-center block p-2 my-2 rounded-md bg-primary mt-4 mx-auto text-white font-bold`}
        onClick={handleConfirmClick}
        disabled={!isValidPassword} // Button disabled if password is invalid
    >
        Confirm
    </button>
</div>
</div>
);
};

export default NewPassword;
