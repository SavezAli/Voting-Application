import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

const SignUp = () => {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        email: '',
        mobile: '',
        address: '',
        pincode: '',
        VoterID: '',
        aadharCardNumber: '',
        password: '',
        confirmPassword: '',
        city: '',
        zone: '',
        image: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [cities, setCities] = useState([]);
    const [zones, setZones] = useState([]);
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [isOtpVerified, setIsOtpVerified] = useState(false);
    const [showOtpPopup, setShowOtpPopup] = useState(false);
    const [otpDisabled, setOtpDisabled] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Fetch cities on component mount
        axios.get('http://localhost:3000/location/cities')
            .then((response) => setCities(response.data))
            .catch((error) => console.error('Error fetching cities:', error));
    }, []);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        const updatedFile = files ? files[0] : value;
        setFormData(prevFormData => ({
            ...prevFormData,
            [name]: updatedFile,
        }));
    };

    const handleCityChange = (e) => {
        const selectedCity = e.target.value;
        setFormData({ ...formData, city: selectedCity, zone: '' });

        // Fetch zones based on selected city
        axios.get(`http://localhost:3000/location/zones/${selectedCity}`)
            .then((response) => setZones(response.data))
            .catch((error) => console.error('Error fetching zones:', error));
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required.';
        if (!formData.age || formData.age < 18) newErrors.age = 'Age must be at least 18.';
        if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'Invalid email address.';
        if (!/^\d{10}$/.test(formData.mobile)) newErrors.mobile = 'Mobile number must be 10 digits.';
        if (!formData.address.trim()) newErrors.address = 'Address is required.';
        if (!/^\d{6}$/.test(formData.pincode)) newErrors.pincode = 'Pincode must be 6 digits.';
        if (!/^[a-zA-Z0-9]{8,12}$/.test(formData.VoterID)) newErrors.VoterID = 'Invalid Voter ID.';
        if (!/^\d{12}$/.test(formData.aadharCardNumber)) newErrors.aadharCardNumber = 'Aadhar Card Number must be 12 digits.';
        if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters.';
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';
        if (!formData.city) newErrors.city = 'City is required.';
        if (!formData.zone) newErrors.zone = 'Zone is required.';
        if (!formData.image) newErrors.image = 'Image is required.';
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');

        const validationErrors = validateForm();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await axios.post('http://localhost:3000/user/signup', formData
                , {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );
            setSuccessMessage('Registration successful! You will be verified shortly...');
            setTimeout(() => window.location.reload(), 3000);
        } catch (error) {
            if (error.response) {
                alert(error.response.data.message || 'An error occurred');
            } else {
                alert('An error occurred. Please try again later.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };



    const handleMobileVerification = async () => {
        if (!formData.mobile.trim()) {
            alert("Please enter a valid mobile number before verifying.");
            return;
        }

        try {
            const response = await axios.post('http://localhost:3000/otp/send-otp',
                { mobile: formData.mobile },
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
            const response = await axios.post('http://localhost:3000/otp/verify-otp', {
                mobile: formData.mobile, otp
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
        <div className='bg-gray-900 text-white'>
            <div className="min-h-screen  flex flex-col justify-center items-center ">
                <form
                    onSubmit={handleSubmit}
                    className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md"
                    encType="multipart/form-data"
                >
                    <h2 className="text-2xl font-bold mb-6 text-center">Voter Registration</h2>

                    {[
                        { label: 'Name', name: 'name', type: 'text' },
                        { label: 'Age', name: 'age', type: 'number' },
                        { label: 'Email', name: 'email', type: 'email' },
                        { label: 'Address', name: 'address', type: 'text' },
                        { label: 'Pincode', name: 'pincode', type: 'text' },
                        { label: 'Voter ID', name: 'VoterID', type: 'text' },
                        { label: 'Aadhar Card Number', name: 'aadharCardNumber', type: 'text' },
                    ].map((field) => (
                        <div className="mb-4" key={field.name}>
                            <label className="block mb-1">{field.label}</label>
                            <input
                                type={field.type}
                                name={field.name}
                                value={formData[field.name]}
                                onChange={handleChange}
                                className="w-full px-3 py-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                                required
                            />
                            {errors[field.name] && <p className="text-red-500 text-sm mt-1">{errors[field.name]}</p>}
                        </div>
                    ))}


                    <div className="mb-4">
                        <label className="block mb-1">Mobile</label>
                        <div className="flex">
                            <input
                                type="text"
                                name="mobile"
                                value={formData.mobile}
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
                        {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>}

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
                        <label className="block mb-1">City</label>
                        <select
                            name="city"
                            value={formData.city}
                            onChange={handleCityChange}
                            className="w-full px-3 py-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                            <option value="">Select City</option>
                            {cities.map((city, index) => (
                                <option key={index} value={city}>
                                    {city}
                                </option>
                            ))}
                        </select>
                        {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1">Zone</label>
                        <select
                            name="zone"
                            value={formData.zone}
                            onChange={handleChange}
                            className="w-full px-3 py-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                            <option value="">Select Zone</option>
                            {zones.map((zone) => (
                                <option key={zone.id} value={zone.name}>
                                    {zone.name}
                                </option>
                            ))}
                        </select>
                        {errors.zone && <p className="text-red-500 text-sm mt-1">{errors.zone}</p>}
                    </div>

                    <div className="mb-4">
                        <label className="block mb-1">Image</label>
                        <input
                            type="file"
                            name="image"
                            onChange={handleChange}
                            className="w-full px-3 py-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                            accept="image/*"
                        />
                        {errors.image && <p className="text-red-500 text-sm mt-1">{errors.image}</p>}
                    </div>

                    {[
                        { label: 'Password', name: 'password' },
                        { label: 'Confirm Password', name: 'confirmPassword' },
                    ].map((field) => (
                        <div className="mb-4 relative" key={field.name}>
                            <label className="block mb-1">{field.label}</label>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name={field.name}
                                value={formData[field.name]}
                                onChange={handleChange}
                                className="w-full px-3 py-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                                required
                            />
                            {errors[field.name] && <p className="text-red-500 text-sm mt-1">{errors[field.name]}</p>}
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-300"
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                    ))}

                    <button
                        type="submit"
                        disabled={!isOtpVerified}
                        className={`w-full text-white py-2 rounded transition duration-300 ${isOtpVerified ? 'bg-orange-600 hover:bg-orange-700' : 'bg-gray-400 cursor-not-allowed'
                            }`}
                    >
                        {isSubmitting ? 'Submitting...' : 'Register'}
                    </button>


                    {errorMessage && <p className="text-red-500 text-sm mt-4 text-center">{errorMessage}</p>}
                    {successMessage && <p className="text-green-500 text-sm mt-4 text-center">{successMessage}</p>}
                </form>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between ">
                <h2 className="text-3xl font-bold flex-1 text-center"></h2>
                <Link to="/">
                    <button className="mt-4 mb-2 p-3 text-white font-medium rounded bg-blue-500 hover:bg-blue-600">
                        Back to Home
                    </button>
                </Link>
            </div>


        </div>
    );
};

export default SignUp;
