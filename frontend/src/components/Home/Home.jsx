// import React, { useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Header from '../Header/Header';
// import { banner, banner2, banner3 } from '../../assets/images'; 


// export default function Home() {
//     useEffect(() => {
//         localStorage.removeItem('token');
//         sessionStorage.clear();
//         localStorage.removeItem('user');

//         const handlePopState = (event) => {
//             event.preventDefault();
//             window.history.pushState(null, null, window.location.href);
//         };

//         window.history.pushState(null, null, window.location.href);
//         window.addEventListener('popstate', handlePopState);

//         return () => {
//             window.removeEventListener('popstate', handlePopState);
//         };
//     }, []);

//     // Settings for the slick carousel
//     const settings = {
//         centerMode: true,
//         centerPadding: '0',
//         dots: true,
//         infinite: true,
//         speed: 500,
//         slidesToShow: 3,
//         slidesToScroll: 1,
//         autoplay: true,
//         autoplaySpeed: 3000,
//         pauseOnHover: true,
//     };

//     return (
//         <div>
//             <Header />
//             <div className="mx-auto w-full max-w-7xl">
//                 <aside className="relative overflow-hidden text-black rounded-lg sm:mx-32 mx-2 sm:py-16">
//                     <div className="relative z-10 max-w-screen-xl px-4 pb-20 pt-10 sm:py-24 mx-auto sm:px-6 lg:px-8 flex flex-col-reverse sm:flex-row items-center justify-between md:gap-32">
//                         {/* Information Div */}
//                         <div className="relative z-30 max-w-xl sm:mt-1 mt-8 space-y-8 text-center sm:text-right sm:ml-auto sm:bg-white sm:bg-opacity-75 sm:p-6 rounded-lg">
//                             <h2 className="text-4xl font-bold sm:text-5xl">
//                                 Your Vote
//                                 <span className="sm:block text-4xl">Your Choice</span>
//                             </h2>
//                             <Link
//                                 className="inline-flex text-white items-center px-6 py-3 font-medium bg-orange-700 rounded-lg hover:opacity-75"
//                                 to="/login"
//                             >
//                                 &nbsp; Login to Vote
//                             </Link>
//                         </div>

//                         {/* Carousel Div */}
//                         <div className="relative perspective-container h-96 sm:w-1/2 w-full">
//                             <Slider {...settings}>
//                                 <div className="carousel-item transform transition-transform duration-700 ease-in-out">
//                                     <img
//                                         src={banner}
//                                         alt="..."
//                                         className="w-full h-full object-cover rounded-xl shadow-lg transform rotate-y-0 scale-100 opacity-100"
//                                     />
//                                 </div>
//                                 <div className="carousel-item transform transition-transform duration-700 ease-in-out">
//                                     <img
//                                         src={banner2}
//                                         alt="..."
//                                         className="w-full h-full object-cover rounded-xl shadow-lg transform rotate-y-45 scale-75 opacity-50"
//                                     />
//                                 </div>
//                                 <div className="carousel-item transform transition-transform duration-700 ease-in-out">
//                                     <img
//                                         src={banner3}
//                                         alt="..."
//                                         className="w-full h-full object-cover rounded-xl shadow-lg transform rotate-y--45 scale-75 opacity-50"
//                                     />
//                                 </div>
//                             </Slider>
//                         </div>
//                     </div>
//                 </aside>

//                 <h1 className="text-center text-xl sm:text-xl py-10 font-medium">"Choose the candidate who not only fits the role but also fuels the future."</h1>
//             </div>
//         </div>
//     );
// }

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../Header/Header';
import banner from '../../assets/images/img_1.png';
import banner2 from '../../assets/images/img_2.png';
import banner3 from '../../assets/images/img_3.png';
import banner4 from '../../assets/images/map.jpg';



const Carousel3D = () => {
  const items = [banner, banner2, banner3, banner4];
  const [activeIndex, setActiveIndex] = useState(0);

  const rotateCarousel = (direction) => {
    setActiveIndex((prev) => (prev + direction + items.length) % items.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      rotateCarousel(1); // Rotate forward automatically
    }, 1500); // Change slide every 3 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);


  return (
    <div className="relative w-full h-96 flex justify-center items-center ">
      <div className="perspective-1000">
        <div
          className="w-full h-full flex justify-center items-center"
          style={{
            transform: `rotateY(${activeIndex * -90}deg)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 1s ease-in-out',
          }}
        >
          {items.map((src, index) => (
            <div

              key={index}
              className="absolute w-72 h-48"
              style={{
                transform: `rotateY(${index * 90}deg) translateZ(300px)`, height: '300px',
              }}
            >
              <img
                src={src}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover rounded-lg shadow-lg"
              />
            </div>
          ))}
        </div>
      </div>
      {/* <button
        className="absolute left-4 bg-gray-700 text-white px-3 py-1 rounded-full hover:bg-gray-500"
        onClick={() => rotateCarousel(-1)}
      >
        &#8592;
      </button>
      <button
        className="absolute right-4 bg-gray-700 text-white px-3 py-1 rounded-full hover:bg-gray-500"
        onClick={() => rotateCarousel(1)}
      >
        &#8594;
      </button> */}
    </div>
  );
};

export default function Home() {
  useEffect(() => {
    localStorage.removeItem('token');
    sessionStorage.clear();
    localStorage.removeItem('user');

    const handlePopState = (event) => {
      event.preventDefault();
      window.history.pushState(null, null, window.location.href);
    };

    window.history.pushState(null, null, window.location.href);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  return (
    <div className="bg-gradient-to-b from-gray-900 to-black text-white min-h-screen font-sans">
      <Header />
      <div className="container mx-auto px-4">
        <aside className="relative overflow-hidden text-white rounded-xl mx-4 my-8 shadow-2xl transform  transition-all duration-500">
          <div className="relative z-10 max-w-screen-xl px-6 pb-16 pt-10 sm:py-20 mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-32">
            {/* Information Div */}
            <div className="relative z-30 max-w-xl bg-gray-800 bg-opacity-90 p-8 rounded-lg shadow-lg backdrop-blur-md hover:shadow-2xl transition-shadow duration-300 transform hover:scale-105   ">
              <h2 className="text-4xl font-extrabold sm:text-5xl text-center lg:text-right">
                Your Vote
                <span className="block text-orange-500">Your Choice</span>
              </h2>
              <p className="mt-4 text-lg text-gray-300 text-center lg:text-right">
                Empower your future by choosing the right leader.
              </p>
              <div className="mt-8 flex justify-center lg:justify-end">
                <Link
                  className="inline-flex items-center px-6 py-3 font-medium bg-orange-700 rounded-full hover:bg-orange-600 transition duration-300 transform hover:scale-110 shadow-lg"
                  to="/login"
                >
                  Login to Vote
                </Link>
              </div>
            </div>

            {/* Carousel Div */}
            <div className="relative w-full  lg:w-1/2 ">
              <Carousel3D />
            </div>
          </div>
        </aside>

        <h1 className="text-center text-2xl sm:text-3xl py-10 font-semibold italic text-gray-300">
          "Choose the candidate who not only fits the role but also fuels the future."
        </h1>

        {/* Animated Call to Action Section */}
        <div className="flex justify-center py-10">
          <div className="group relative w-80 h-80 bg-gray-800 rounded-lg shadow-2xl transform hover:scale-110 hover:shadow-pink-500 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-600 opacity-0 group-hover:opacity-100 transition duration-500 rounded-lg"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
              <h3 className="text-xl font-bold text-white">Be a Part of the Change</h3>
              <Link
                to="/signup"
                className="px-6 py-3 bg-orange-700 text-white rounded-full font-medium hover:bg-orange-600 transition duration-300"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
