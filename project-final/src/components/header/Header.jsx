'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
// 💡 Import the search icon
import { FaSearch, FaBars } from 'react-icons/fa';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const toggleDropdown = () => {
        setIsOpen(!isOpen);
    };

    const pages = [
        { name: 'Home', href: '/' },
        { name: 'Vehicle Search', href: '/Cardetailsearch' },
        { name: 'Vehicle Detail', href: '/Vehicle-detail' },
        { name: 'Dashboard', href: '/Dashboard' },
        { name: 'Purchase Management', href: '/DashboardPurchase' },
    ];

    return (
        <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">

            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8"> {/* max-w -max width */}

                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        {/* Dropdown Menu */}
                        <div className="relative mr-4" ref={dropdownRef}>
                            <button
                                onClick={toggleDropdown}
                                className="flex items-center justify-center w-10 h-10 rounded-md hover:bg-gray-100 transition-colors"
                                aria-haspopup="true"
                                aria-expanded={isOpen}
                            >
                                <FaBars className="text-gray-700" />
                            </button>
                            
                            {isOpen && (
                                <div className="absolute left-0 mt-2 w-56 origin-top-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                                    <div className="py-1" role="none">
                                        {pages.map((page) => (
                                            <Link
                                                key={page.name}
                                                href={page.href}
                                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                                onClick={() => setIsOpen(false)}
                                            >
                                                {page.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Logo */}
                        <div className="shrink-0 flex flex-col leading-none">
                            <div className="text-xl font-bold text-gray-900 text-left">
                                SILVER RIVER
                            </div>
                            <div className="text-xs font-semibold uppercase text-gray-600 tracking-widest mt-0.5">
                                MOTOR COMPANY
                            </div>
                        </div>
                    </div>

                    {/* Primary Navigation - Centered */}
                    <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-600">
                        <Link href="/usedcarsearch" className='hover-text-black'>Search Vehicle</Link>
                        <Link href="#" className="hover:text-black">How It Works</Link>
                        <Link href="#" className="hover:text-black">About Us</Link>
                        <Link href="#" className="hover:text-black">Blog</Link>
                        <Link href="#" className="hover:text-black">Contact</Link>
                    </nav>

                    {/* Action Buttons: Search Icon, Login, Register - Right side */}
                    <div className="flex items-center">
                        <div className="hidden md:flex items-center space-x-6">
                            {/* Search Icon (hidden on mobile to make space for center nav) */}
                            <button
                                className="p-2 text-gray-600 hover:text-black transition focus:outline-none"
                                aria-label="Search"
                            >
                                <FaSearch className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Login and Register buttons */}
                        <div className="flex items-center space-x-3">
                            <Link href="/Login" className="bg-blue-700 bg-opacity-522 text-white px-4 py-2 text-sm rounded hover:bg-gray-800 transition">
                                Login
                            </Link>
                            <Link href="/Signup" className="bg-black text-white px-4 py-2 text-sm rounded hover:bg-gray-800 transition">
                                Register
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;