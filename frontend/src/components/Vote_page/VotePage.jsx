import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const VotePage = () => {
  const [candidates, setCandidates] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [isVoted, setIsVoted] = useState(false);
  const [isPhotoTaken, setIsPhotoTaken] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [isPhotoSaved, setIsPhotoSaved] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:3000/user/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setIsVoted(res.data.isVoted);
        setUser(res.data);
      } catch (err) {
        console.error("Error fetching user data:", err);
      }
    };
    if (token) {
      fetchUser();
    }
  }, []);

  useEffect(() => {
    const fetchCandidates = async () => {
      setLoading(true);
      try {
        const city = user?.city || "";
        const zone = user?.zone || "";

        const response = await axios.get(
          `http://localhost:3000/candidate?city=${city}&zone=${zone}`
        );

        setCandidates(response.data);
      } catch (err) {
        setError("Failed to load candidates");
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchCandidates();
    }
  }, [user]);

  const handleVote = async (candidateId) => {
    setMessage(null);
    
    try {
      const token = localStorage.getItem("token");
  
      if (!token) {
        setMessage("No token found. Please login.");
        return;
      }
  
      // Step 1: Request OTP
      const response = await axios.post('http://localhost:3000/otp/send-otp',
        { mobile: user.mobile },
        { headers: { 'Content-Type': 'application/json' } }
    );
  
      
  
      const userOtp = prompt("Enter the OTP sent to your registered email/phone:");
  
      if (!userOtp) {
        setMessage("OTP verification cancelled.");
        return;
      }
  
      // Step 2: Verify OTP
      const verifyResponse = await axios.post(
        "http://localhost:3000/otp/verify-otp",
        { mobile: user.mobile,
          otp : userOtp },
        { headers: { 'Content-Type': 'application/json' } }
        
      );
  
      if (!verifyResponse.data.verified) {
        setMessage("Invalid OTP. Please try again.");
        return;
      }
  
      // Step 3: Proceed with voting
      const voteResponse = await axios.post(
        `http://localhost:3000/candidate/vote/${candidateId}`,
        { photo }, // Send captured photo with the vote
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
  
      setMessage(voteResponse.data.message);
      setIsVoted(true);
  
    }catch (err) {
      console.error("Voting Error:", err);
    
      const errorMessage = err.response?.data?.err || "An error occurred while voting";
      setMessage(errorMessage);
    
      // Show alert if it's an alert message
      alert(errorMessage);
    }
  };

  const startCamera = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      })
      .catch((err) => {
        console.error("Error accessing camera:", err);
      });
  };

  const capturePhoto = async () => {
    if (canvasRef.current && videoRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext("2d");
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      const base64Image = canvas.toDataURL("image/jpeg");
      setPhoto(base64Image);
      setIsPhotoTaken(true);
      setIsPhotoSaved(false); // Reset photo saved status when a new photo is taken
    }
  };

  const savePhoto = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!photo) {
        setMessage("No photo to save. Please capture a photo first.");
        return;
      }

      const response = await axios.post(
        "http://localhost:3000/voteduser/save-photo",
        { photo },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(response.data.message || "Photo saved successfully.");
      setIsPhotoSaved(true); // Mark photo as saved
    } catch (err) {
      console.error("Error saving photo:", err);
      setMessage("Failed to save photo."); 
    }
  };

  if (loading) {
    return <div className="text-center py-10">Loading candidates...</div>;
  }

  if (error) {
    return <div className="text-center text-red-600 py-10">{error}</div>;
  }

  return (
    <div className="mx-auto w-full  p-5 bg-black">
      <h1 className="text-2xl font-bold text-center mb-5">Candidates List</h1>
      <Link to="/userhome">
        <button className="mt-8 mb-4 p-3 text-white font-medium rounded bg-blue-500 hover:bg-blue-600">
          Back to Home
        </button>
      </Link>
      {message && (
        <div className="text-center mb-5">
          <p className="text-lg font-medium text-blue-600">{message}</p>
        </div>
      )}

      {/* Camera and Photo Capture */}
      <div className="text-center mb-6">
        {!isPhotoTaken ? (
          <>
            <button
              onClick={startCamera}
              className="p-3 mb-4 text-white font-medium rounded bg-green-500 hover:bg-green-600"
              disabled={isVoted}
            >
              Start Camera
            </button>
            <div className="flex justify-center bg-grey">
              <video ref={videoRef} className="border rounded-lg w-full max-w-md bg-slate-500" />
            </div>
            <button
              onClick={capturePhoto}
              className="mt-4 p-3 text-white font-medium rounded bg-blue-500 hover:bg-blue-600"
              disabled={isVoted }
            >
              Capture Photo
            </button>
          </>
        ) : (
          <div className="text-center">
            <p className="text-lg font-medium mb-4">Photo captured successfully!</p>
            <img
              src={photo}
              alt="Captured"
              className="border rounded-lg mx-auto w-full max-w-sm"
            />
            <button
              onClick={savePhoto}
              className={`mt-4 p-3 text-white font-medium rounded ${isPhotoSaved ? "bg-gray-600" : "bg-yellow-500 hover:bg-yellow-600"}  `}
              disabled={isPhotoSaved}
            >
              Save Photo
            </button>
          </div>
        )}
      </div>

      {/* Candidate List */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
  {candidates.map((candidate) => (
    <div
      key={candidate._id}
      className="border rounded-lg p-4 shadow-md bg-gray-400"
    >
      {/* Candidate Logo */}
      <div className="flex justify-center mb-4">
        <img
          src={`data:image/png;base64,${candidate.partyLogo}`} // Replace with your logo source
          alt={`${candidate.name} Logo`}
          className="w-16 h-16 object-contain border border-gray-300 rounded-full shadow"
        />
      </div>

      {/* Candidate Details */}
      <h2 className="text-xl font-semibold text-center">{candidate.name}</h2>
      <p className=" font-semibold text-center">Party: {candidate.party}</p>

      {/* Vote Button */}
      <button
        className={`mt-3 w-full text-white ${
          isVoted || !isPhotoSaved ? "bg-gray-600" : "bg-blue-600"
        } hover:bg-blue-700 font-medium rounded-lg text-sm px-5 py-2.5`}
        onClick={() => handleVote(candidate._id)}
        disabled={isVoted || !isPhotoSaved}
      >
        {isVoted ? "You have voted" : "Vote"}
      </button>
    </div>
  ))}
</div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default VotePage;
