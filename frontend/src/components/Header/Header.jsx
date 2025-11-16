// import React from 'react'
// import { Link,NavLink } from 'react-router-dom'; 


// export default function Header() {
//     return (
//         <header className="shadow sticky z-50 top-0">
//             <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
//                 <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
//                     <Link to="/" className="flex items-center">
//                         <img
//                             src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
//                             className="mr-3 h-12"
//                             alt="Logo"
//                         />
//                     </Link>
//                     <div className="flex items-center lg:order-2">
//                         <Link
//                             to="/login"
//                             className="text-gray-800 hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 focus:outline-none"
//                         >
//                             Log in
//                         </Link>
//                         <Link
//                             to="/signup"
//                             className="text-white bg-orange-700 hover:bg-orange-800 focus:ring-4 focus:ring-orange-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 focus:outline-none"
//                         >
//                          SignUp
//                         </Link>
//                     </div>
//                     <div
//                         className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
//                         id="mobile-menu-2"
//                     >
//                         <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
//                             <li>
//                                 <NavLink
//                                     to="/"
//                                     className={({isActive}) =>
//                                         `block py-2 pr-4 pl-3 duration-200 border-b 
//                                          ${isActive ?
//                                              "border-orange-700 text-orange-700" :
//                                              "border-gray-100 text-gray-700"
//                                          }
//                                          border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
//                                     }
//                                 >
//                                     Home
//                                 </NavLink>
//                             </li>
//                             <li>
//                                 <NavLink
//                                     to="/about"
//                                     className={({isActive}) =>
//                                         `block py-2 pr-4 pl-3 duration-200 border-b 
//                                          ${isActive ?
//                                              "border-orange-700 text-orange-700" :
//                                              "border-gray-100 text-gray-700"
//                                          }
//                                          border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
//                                     }
//                                 >
//                                     About
//                                 </NavLink>
//                             </li>
//                             <li>
//                                 <NavLink
//                                     to="/contact"
//                                     className={({isActive}) =>
//                                         `block py-2 pr-4 pl-3 duration-200 border-b 
//                                          ${isActive ?
//                                              "border-orange-700 text-orange-700" :
//                                              "border-gray-100 text-gray-700"
//                                          }
//                                          border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-orange-700 lg:p-0`
//                                     }
//                                 >
//                                     Contact
//                                 </NavLink>
//                             </li>    
//                         </ul>
//                     </div>
//                 </div>
//             </nav>
//         </header>
//     );
// }import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import img from "../../assets/images/vote_logo_1.png";

export default function Header() {
    return (
        <header className="sticky top-0 z-50">
            <nav className="bg-gradient-to-r from-gray-800 via-gray-900 to-gray-700 shadow-lg rounded-lg px-4 lg:px-6 py-4 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl">
                <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
                    <Link to="/" className="flex items-center">
                        <img
                            src={img}
                            className="h-14 w-auto rounded-full object-cover shadow-md bg-slate-300"
                            alt="Logo"
                        />
                        
                    </Link>
                    <div className="flex items-center lg:order-2">
                        <Link
                            to="/login"
                            className="text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 focus:ring-4 focus:ring-purple-300 font-medium rounded-full text-sm px-6 py-3 lg:px-6 lg:py-3 mr-2 focus:outline-none transition duration-300 ease-in-out shadow-lg hover:shadow-neonPurple"
                        >
                            Log in
                        </Link>
                        <Link
                            to="/signup"
                            className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 focus:ring-4 focus:ring-cyan-300 font-medium rounded-full text-sm px-6 py-3 lg:px-6 lg:py-3 mr-2 focus:outline-none transition duration-300 ease-in-out shadow-lg hover:shadow-neonCyan"
                        >
                            SignUp
                        </Link>
                    </div>
                    <div
                        className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
                        id="mobile-menu-2"
                    >
                        <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                            <li>
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 rounded-full
                                         ${isActive ? "text-white bg-gradient-to-r from-purple-500 to-pink-500" : 
                                          "text-gray-400 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500"}
                                         transition-all ease-in-out`
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/about"
                                    className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 rounded-full
                                         ${isActive ? "text-white bg-gradient-to-r from-purple-500 to-pink-500" : 
                                          "text-gray-400 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500"}
                                         transition-all ease-in-out`
                                    }
                                >
                                    About
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/contact"
                                    className={({ isActive }) =>
                                        `block py-2 pr-4 pl-3 duration-200 rounded-full
                                         ${isActive ? "text-white bg-gradient-to-r from-purple-500 to-pink-500" : 
                                          "text-gray-400 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500"}
                                         transition-all ease-in-out`
                                    }
                                >
                                    Contact
                                </NavLink>
                            </li>    
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}
