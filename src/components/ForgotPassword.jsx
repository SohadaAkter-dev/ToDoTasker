import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { verifyEmailRequest } from '../API/Api';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
const navigate = useNavigate();
const [email, setEmail] = useState('');
const [isValidEmail, setIsValidEmail] = useState(true);
const [isClicked, setIsClicked] = useState(false);
const [loading, setLoading] = useState(false); // Loading state for the button

// Email validation regex
const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

// Update email validity on change (real-time validation)
const handleEmailChange = (e) => {
setEmail(e.target.value);
};

useEffect(() => {
// Check if email matches the regex in real-time
if (email === '' || emailRegex.test(email)) {
setIsValidEmail(true);
} else {
setIsValidEmail(false);
}
}, [email]);

// Handle Send button click
const handleSendEmail = () => {
setIsClicked(true); // To trigger validation message if any
if (!email) {
toast.error("Please enter your email");
} else {
setLoading(true); // Start loading
verifyEmailRequest(email)
    .then((result) => {
        if (result === true) {
            navigate("/otp-verify");
        } else {
            // toast.error("User not found");
        }
    })
    .finally(() => {
        setLoading(false); // Stop loading
    });
}
};

return (
<div className='h-screen w-full flex justify-center items-center bg-tertiary'>
<div className='p-9'>
    {/* Email input field */}
    <input
        type="email"
        value={email}
        onChange={handleEmailChange}
        placeholder="Enter your email"
        className={`block w-[700px] p-2 rounded-md outline-none ${(!isValidEmail && isClicked) && 'border-red-500'}`}
    />
    {/* Validation error message on click */}
    {isClicked && !isValidEmail && email && (
        <p className="text-red-500 text-sm mt-1">Please enter a valid email address.</p>
    )}
    {/* Send button with loading indicator */}
    <button
        className={`w-[200px] justify-items-center block p-2 my-2 rounded-md ${isValidEmail && email ? 'bg-primary' : 'bg-gray-400 cursor-not-allowed'} text-white mt-4 mx-auto`}
        onClick={handleSendEmail}
        disabled={!isValidEmail || email === '' || loading}
    >
        {loading ? 'Sending...' : 'Send'}
    </button>
</div>
</div>
);
};

export default ForgotPassword;
