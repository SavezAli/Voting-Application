import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const AddCandidateForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        party: "",
        dateOfBirth: "",
        age: "",
        gender: "",
        aadharCardNumber: "",
        voterCardNumber: "",
        mobileNumber: "",
        email: "",
        highestQualification: "",
        criminalRecord: "",
        assetsDeclaration: "",
        city: "",
        zone: "",
        passportPhoto: null,
        partyLogo: null 

    });
    const [errors, setErrors] = useState({});
    const [cities, setCities] = useState([]);
    const [zones, setZones] = useState([]);
    const token = localStorage.getItem("token");

    useEffect(() => {
        // Fetch cities from an API or predefined data
        axios.get("http://localhost:3000/location/cities").then((response) => { 
            setCities(response.data);
        });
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
        setFormData({ ...formData, city: selectedCity, zone: "" });

        // Fetch zones based on selected city
        axios.get(`http://localhost:3000/location/zones/${selectedCity}`).then((response) => {
            setZones(response.data);
        });
    };

    const validate = () => {
        const newErrors = {};
        const nameRegex = /^[A-Za-z\s]+$/;
        const aadharRegex = /^\d{12}$/;
        const voterRegex = /^[A-Z0-9]{10,}$/;
        const emailRegex = /^\S+@\S+\.\S+$/;
    
        if (!formData.name || !nameRegex.test(formData.name)) {
            newErrors.name = "Name should only contain alphabets and spaces.";
        }
        if (!formData.party) {
            newErrors.party = "Party name is required.";
        }
        if (!formData.dateOfBirth) {
            newErrors.dateOfBirth = "Date of birth is required.";
        }
        if (!formData.gender) {
            newErrors.gender = "Gender is required.";
        }
        if (!formData.age || isNaN(formData.age) || formData.age < 25 || formData.age > 100) {
            newErrors.age = "Age must be between 25 and 100.";
        }
        if (!formData.aadharCardNumber || !aadharRegex.test(formData.aadharCardNumber)) {
            newErrors.aadharCardNumber = "Aadhar Card Number must be 12 digits.";
        }
        if (!formData.voterCardNumber || !voterRegex.test(formData.voterCardNumber)) {
            newErrors.voterCardNumber = "Voter Card Number must be at least 10 alphanumeric characters.";
        }
        if (!formData.mobileNumber || !/^\d{10}$/.test(formData.mobileNumber)) {
            newErrors.mobileNumber = "Mobile Number must be exactly 10 digits.";
        }
        if (!formData.email || !emailRegex.test(formData.email)) {
            newErrors.email = "Invalid email address.";
        }
        if (!formData.highestQualification) {
            newErrors.highestQualification = "Highest Qualification is required.";
        }
        if (formData.criminalRecord === "") {
            newErrors.criminalRecord = "Criminal Record is required.";
        }
        if (!formData.assetsDeclaration) {
            newErrors.assetsDeclaration = "Assets Declaration is required.";
        }
        if (!formData.city) {
            newErrors.city = "City is required.";
        }
        if (!formData.zone) {
            newErrors.zone = "Zone is required.";
        }
        if (!formData.passportPhoto) {
            newErrors.passportPhoto = "Passport photo is required.";
        }
        if (!formData.partyLogo) {
            newErrors.partyLogo = "Party logo is required.";
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
       
    };
    

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        try {
            const response = await axios.post(
                "http://localhost:3000/candidate",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'multipart/form-data',
                    }
                }
            );
            console.log(response, "response");
            alert("Candidate added successfully!");
            setFormData({
                name: "",
                party: "",
                dateOfBirth: "",
                gender: "",
                age: "",
                aadharCardNumber: "",
                voterCardNumber: "",
                mobileNumber: "",
                email: "",
                highestQualification: "",
                criminalRecord: "",
                assetsDeclaration: "",
                city: "",
                zone: "",
                passportPhoto: null,
                partyLogo: null
            });
            setErrors({});
            //reload
            window.location.reload();
        } catch (error) {
            if (error.response) {
                // Handle error from backend
                alert(error.response.data.message || 'An error occurred'); // Show the error to the user
            } else {
                alert('An error occurred. Please try again later.');
            }
        }
    };

    return (
        <div className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                <Link to="/admin_dashboard">
                    <button className="mt-8 mb-4 p-3 text-white font-medium rounded bg-blue-500 hover:bg-blue-600">
                        Back to Home
                    </button>
                </Link>
            </div>
            <div className="flex justify-center">
                <form
                    onSubmit={handleSubmit}
                    className="bg-gray-800  p-8 rounded-lg shadow-lg w-full max-w-md"
                    encType="multipart/form-data"
                >
                    <h2 className="text-2xl font-bold mb-6 text-center">Add Candidate</h2>

                    {/* Name Field */}
                    <div className="mb-4">
                        <label className="block">Candidate full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        />
                        {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}
                    </div>

                    {/* Party Field */}
                    <div className="mb-4">
                        <label className="block">Party Name</label>
                        <input
                            type="text"
                            name="party"
                            value={formData.party}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        />
                        {errors.party && <p className="text-red-600 text-sm">{errors.party}</p>}
                    </div>

                    {/* date of birt */}
                    <div className="mb-4">
                        <label className="block ">Date of Birth</label>
                        <input
                            type="date"
                            name="dateOfBirth"
                            value={formData.dateOfBirth}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        />
                        {errors.dateOfBirth && (
                            <p className="text-red-600 text-sm">{errors.dateOfBirth}</p>
                        )}
                    </div>

                    {/* Age Field */}
                    <div className="mb-4">
                        <label className="block">Age</label>
                        <input
                            type="number"
                            name="age"
                            value={formData.age}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        />
                        {errors.age && <p className="text-red-600 text-sm">{errors.age}</p>}
                    </div>

                    {/* Gender */}
                    <div className="mb-4">
                        <label className="block ">Gender</label>
                        <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        >
                        <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                        {errors.gender && <p className="text-red-600 text-sm">{errors.gender}</p>}
                    </div>

                    {/* Aadhar Card Number */}
                    <div className="mb-4">
                        <label className="block">Aadhar Card Number</label>
                        <input
                            type="text"
                            name="aadharCardNumber"
                            value={formData.aadharCardNumber}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        />
                        {errors.aadharCardNumber && (
                            <p className="text-red-600 text-sm">{errors.aadharCardNumber}</p>
                        )}
                    </div>

                    {/* Voter Card Number */}
                    <div className="mb-4">
                        <label className="block">Voter Card Number</label>
                        <input
                            type="text"
                            name="voterCardNumber"
                            value={formData.voterCardNumber}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        />
                        {errors.voterCardNumber && (
                            <p className="text-red-600 text-sm">{errors.voterCardNumber}</p>
                        )}
                    </div>

                    {/* Mobile Number */}
                    <div className="mb-4">
                        <label className="block">Mobile Number</label>
                        <input
                            type="text"
                            name="mobileNumber"
                            value={formData.mobileNumber}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        />
                        {errors.mobileNumber && (
                            <p className="text-red-600 text-sm">{errors.mobileNumber}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div className="mb-4">
                        <label className="block">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        />
                        {errors.email && <p className="text-red-600 text-sm">{errors.email}</p>}
                    </div>

                    {/*Higest Qualification */}
                    <div className="mb-4">
                        <label className="block">Highest Qualification</label>
                        <input
                            type="text"
                            name="highestQualification"
                            value={formData.highestQualification}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        />
                        {errors.highestQualification && (
                            <p className="text-red-600 text-sm">{errors.highestQualification}</p>
                        )}
                    </div>

                    {/*Criminal Record yes or no*/}
                    <div className="mb-4">
                        <label className="block">Criminal Record</label>
                        <select
                            name="criminalRecord"
                            value={formData.criminalRecord}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        >
                            <option value="">select</option>
                            <option value="yes">Yes</option>
                            <option value="no">No</option>
                        </select>
                        {errors.criminalRecord && (
                            <p className="text-red-600 text-sm">{errors.criminalRecord}</p>
                        )}
                    </div>

                    {/* Assets Declaration */}
                    <div className="mb-4">
                        <label className="block">Assets Declaration</label>
                        <textarea
                            name="assetsDeclaration"
                            value={formData.assetsDeclaration}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        ></textarea>
                        {errors.assetsDeclaration && (
                            <p className="text-red-600 text-sm">{errors.assetsDeclaration}</p>
                        )}
                    </div>

                    {/* City Dropdown */}
                    <div className="mb-4">
                        <label className="block ">Representing City</label>
                        <select
                            name="city"
                            value={formData.city}
                            onChange={handleCityChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        >
                            <option value="">Select City</option>
                            {cities.length > 0 ? (
                                cities.map((city, index) => (
                                    <option key={index} value={city}>
                                        {city}
                                    </option>
                                ))
                            ) : (
                                <option disabled>Loading cities...</option>
                            )}
                        </select>
                        {errors.city && <p className="text-red-600 text-sm">{errors.city}</p>}
                    </div>

                    {/* Zone Dropdown */}
                    <div className="mb-4">
                        <label className="block">Representing Zone</label>
                        <select
                            name="zone"
                            value={formData.zone}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        >
                            <option value="">Select Zone</option>
                            {zones.map((zone) => (
                                <option key={zone.id} value={zone.name}>
                                    {zone.name}
                                </option>
                            ))}
                        </select>
                        {errors.zone && <p className="text-red-600 text-sm">{errors.zone}</p>}
                    </div>
                    {/* Profile Image Upload */}
                    <div className="mb-4">
                        <label className="block">Passport photo</label>
                        <input
                            type="file"
                            name="passportPhoto"
                            accept="image/*"
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        />
                        {errors.profileImage && (
                            <p className="text-red-600 text-sm">{errors.passportPhoto}</p>
                        )}
                    </div>

                    {/* Banner Image Upload */}
                    <div className="mb-4">
                        <label className="block">Party Logo</label>
                        <input
                            type="file"
                            name="partyLogo"
                            accept="image/*"
                            onChange={handleChange}
                            className="w-full px-3 py-2 border rounded-lg bg-gray-700 text-white"
                        />
                        {errors.bannerImage && (
                            <p className="text-red-600 text-sm">{errors.partyLogo}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full px-3 py-2 bg-blue-500 text-white rounded-lg"
                    >
                        Add Candidate
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddCandidateForm;
