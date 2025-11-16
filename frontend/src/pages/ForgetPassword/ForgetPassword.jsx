import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const ForgetPassword = () => {
    const [formData, setFormData] = useState({
        aadharCardNumber: '',
        password: '',
        confirmPassword: ''
    });
        const [otp, setOtp] = useState('');
        const [otpSent, setOtpSent] = useState(false);
        const [isOtpVerified, setIsOtpVerified] = useState(false);
         const [otpDisabled, setOtpDisabled] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        // Clear session or credentials when entering the Home page
        localStorage.removeItem('token'); // Replace with your session key
        sessionStorage.clear();
        localStorage.removeItem('user');

        // Disable back navigation
        const handlePopState = (event) => {
            event.preventDefault();
            window.history.pushState(null, "null", window.location.href);
        };

        window.history.pushState(null, "null", window.location.href); // Push current state to history
        window.addEventListener('popstate', handlePopState);

        return () => {
            window.removeEventListener('popstate', handlePopState);
        };
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const validateAadharNumber = (number) => {
        const regex = /^\d{12}$/; // Aadhar card should have 12 digits
        return regex.test(number);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
            if(!isOtpVerified){
                alert("Please verify your mobile number before changing your password.");   
                return;
            }
        if (!validateAadharNumber(formData.aadharCardNumber)) {
            setErrorMessage('Invalid Aadhar Card Number. It should be 12 digits.');
            return;
        }

        try {
            const response = await axios.put("http://localhost:3000/user/reset-password", formData, {
                headers: {
                   "Content-Type": "application/json",
                },
             });

            if (response.status === 200) {
                alert("Password changed successfully");
                window.location.href = '/'; // Redirect to Home page
            }
            else {
                alert("Error changing password. Please try again.");
            }
            
            // Clear previous error messages
            setErrorMessage('');
      
           
        } catch (error) {
            const errorMsg =
                error.response?.data?.message ||
                'error changing password.';
            setErrorMessage(errorMsg);
            console.error('Login Error:', errorMsg);
        }
    };
    const handleMobileVerification = async () => {
        if (!formData.aadharCardNumber.trim()) {
            alert("Please enter a valid mobile number before verifying.");
            return;
        }

        try {
            console.log("Sending OTP request for forgot password:", formData.aadharCardNumber);
            const response = await axios.post('http://localhost:3000/otp/send-otp-forgot-password',
                { aadharCardNumber: formData.aadharCardNumber },
                { headers: { 'Content-Type': 'application/json' } }
            );

            setOtpSent(true);
            alert("OTP sent successfully!");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to send OTP. Please check the mobile number.");
        }
    };

    const handleOtpVerification = async () => {
        if (!otp.trim()) {
            alert("Please enter the OTP.");
            return;
        }

        try {
            const response = await axios.post('http://localhost:3000/otp/verify-otp-aadhar', {
                otp:otp,
                aadharCardNumber: formData.aadharCardNumber
            });

            if (response.data.verified) {
                setIsOtpVerified(true);
                setOtpSent(false);
                setOtpDisabled(true);
                alert("Mobile number verified successfully!");
            } else {
                alert(response.data.message || "Invalid OTP. Please try again.");
            }
        } catch (error) {
            alert(error.response?.data?.message || "OTP verification failed. Please try again.");
        }
    };

    return (
        <>
            <div className='bg-gray-900 text-white'>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between  py-4">
                    <h2 className="text-3xl font-bold flex-1 text-center"></h2>
                    <Link to="/">
                        <button className="mt-4 mb-2 p-3 text-white font-medium rounded bg-blue-500 hover:bg-blue-600">
                            Back to Home
                        </button>
                    </Link>
                </div>
                <div className="flex justify-center items-center min-h-screen bg-gray-900">
                    <form
                        onSubmit={handleSubmit}
                        className="bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-md text-white"
                    >
                        <h2 className="text-2xl font-bold mb-6 text-center">Password Reset</h2>

                        <div className="mb-4">
                        <label className="block mb-1">Aadhar Card Number</label>
                        <div className="flex">
                            <input
                                type="text"
                                name="aadharCardNumber"
                                value={formData.aadharCardNumber}
                                onChange={handleChange}
                                className="w-full px-3 py-2 rounded bg-gray-700 text-white focus:outline-none"
                                disabled={isOtpVerified}
                            />
                            <button
                                type="button"
                                onClick={handleMobileVerification}
                                className={`ml-2 ${isOtpVerified ? 'bg-green-500' : 'bg-blue-500 hover:bg-blue-600'} text-white px-3 py-2 rounded`}
                                disabled={otpDisabled} // Disable once verified
                            >
                                {isOtpVerified ? 'Verified' : otpSent ? 'Re-send OTP' : 'Verify'}
                            </button>
                        </div>
                    </div>
                    {otpSent && !isOtpVerified && (
                        <div className="mb-4">
                            <label className="block mb-1">Enter OTP</label>
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                className="w-full px-3 py-2 rounded bg-gray-700 text-white focus:outline-none"
                            />
                            <button 
                                onClick={handleOtpVerification} 
                                className="mt-2 bg-green-500 text-white px-4 py-2 rounded"
                                
                                disabled={otpDisabled} // Disable once verified
                            >
                                Verify OTP
                            </button>
                        </div>
                    )}
                        <div className="mb-4">
                            <label className="block text-gray-300">Password</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-700 text-white"
                                required
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-300">Confirm Password</label>
                            <input
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-600 rounded-lg bg-gray-700 text-white"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={!otpSent && !isOtpVerified}
                            className="w-full text-white disabled:cursor-not-allowed bg-orange-700 hover:bg-orange-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                        >
                            Change Password
                        </button>

                        {errorMessage && (
                            <div className="mt-4 text-red-400 text-center">
                                {errorMessage}
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </>
    );
};

export default ForgetPassword;
