import React, { useState } from 'react';
import VerificationInput from "react-verification-input";
import { OTPverifyRequest } from '../API/Api';
import { getEmail } from '../helper/SessionHelper';
import { useNavigate } from 'react-router-dom';

const OtpVerify = () => {
    const navigate = useNavigate();
const [otp, setOtp] = useState('');
const [isValid, setIsValid] = useState(true);
const [message, setMessage] = useState('');

const handleOtpChange = (value) => {
setOtp(value);
// Validate the OTP: 6-digit numeric-only
if (/^\d{6}$/.test(value)) {
    setIsValid(true);
    setMessage('');
} else {
    setIsValid(false);
}
};

const handleVerifyClick = () => {
if (isValid && otp.length === 6) {
    // Proceed with OTP verification logic
    OTPverifyRequest(getEmail(), otp)
    .then((result)=>{
        if(result===true){
             navigate("/new-password")
        }
        else{

            setMessage(" Invalid OTP!");
        }
    })
} else {
    setMessage("Invalid OTP. Please enter a 6-digit number.");
}
};

return (
<div className='h-screen w-full flex justify-center items-center bg-quaternary'>
    <div className='p-9'> 
        <VerificationInput 
            validChars="0-9"
            onChange={handleOtpChange}
            value={otp}
            length={6} // Assuming OTP has a 6-digit length
            autoFocus
        />
        {!isValid && (
            <p className="text-red-500 text-center mt-2">Please enter a valid 6-digit OTP</p>
        )}
        <button
            onClick={handleVerifyClick}
            disabled={!isValid}
            className={`w-[200px] justify-items-center block p-2 my-2 rounded-md ${isValid ? 'bg-tertiary' : 'bg-gray-400'} mt-4 mx-auto text-primary font-bold`}
        >
            Verify
        </button>
        {message && (
            <p className={`text-center mt-2 ${isValid ? 'text-white' : 'text-white'}`}>
                {message}
            </p>
        )}
    </div>
</div>
);
};

export default OtpVerify
