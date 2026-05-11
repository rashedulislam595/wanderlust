'use client'
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { CgProfile } from 'react-icons/cg';

const Navbar = () => {
    const isActive = usePathname()
    
    return (
        <div className='bg-white shadow-sm sticky top-0 z-10'>
            <div className='flex justify-between items-center w-11/12 mx-auto p-5'>
                <ul className='flex gap-3 items-center'>
                    <li><Link href={'/'} className={`${isActive ==="/"?"border-b-2 border-b-green-500 text-green-600":""}`}>Home</Link></li>
                    <li><Link href={'/destination'} className={`${isActive ==="/destination"?"border-b-2 border-b-green-500 text-green-600":""}`}>Destination</Link></li>
                    <li><Link href={'/my-booking'} className={`${isActive ==="/my-booking"?"border-b-2 border-b-green-500 text-green-600":""}`}>My Booking</Link></li>
                    <li><Link href={'/admin'} className={`${isActive ==="/admin"?"border-b-2 border-b-green-500 text-green-600":""}`}>Admin</Link></li>
                </ul>

                <div>
                    <Image src={'/assets/wanderlast.png'} alt='logo' width={150} height={150} />
                </div>

                <ul className='flex gap-3 items-center'>
                    <li><Link href={'/profile'} className='flex gap-1.5 items-center'><CgProfile />Profile</Link></li>
                    <li><Link href={'/login'}>Login</Link></li>
                    <li><Link href={'/signup'}>SignUP</Link></li>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;