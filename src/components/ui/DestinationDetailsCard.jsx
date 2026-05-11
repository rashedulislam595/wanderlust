'use client';
import React from 'react';
import Image from 'next/image';
import { FaArrowLeft, FaCircleCheck } from 'react-icons/fa6';
import Link from 'next/link';
import { Button } from '@heroui/react';
import DestinationUpdateModal from '../DestinationUpdateModal';
import DeleteDestinationAlert from '../DeleteDestinationAlert';

const DestinationDetailsCard = ({ destination }) => {

    const { price, imageUrl, duration, destinationName, country, description, departureDate } = destination;
    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:p-6 space-y-6">

            <div className='flex justify-between items-center gap-5'>
                <Link href={'/destination'}><Button variant='ghost' className="text-gray-400 rounded-md"><FaArrowLeft />Back to Destinations</Button></Link>

                <div className='flex gap-5 items-center'>
                    <DestinationUpdateModal destination={destination} />
                    <DeleteDestinationAlert destination={destination}/>
                </div>
            </div>

            {/* Top Image */}
            <div className="relative w-full rounded-2xl overflow-hidden shadow-lg">
                <Image
                    src={imageUrl}
                    alt="Bali Paradise"
                    width={300} height={300}
                    className=" w-full h-96 "
                />
            </div>

            {/* Content Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Content */}
                <div className="lg:col-span-2 space-y-5 sm:space-y-6">

                    {/* Header */}
                    <div>
                        <p className="text-xs sm:text-sm text-gray-500">{country}</p>
                        <h1 className="text-2xl sm:text-3xl font-bold">
                            {destinationName}
                        </h1>

                        <div className="flex flex-wrap items-center gap-2 mt-2 text-sm">
                            <span className="text-green-600 font-semibold">★ 4.9</span>
                            <span className="text-gray-500">(234 reviews)</span>
                            <span className="text-gray-400 hidden sm:inline">
                                {duration}
                            </span>
                        </div>
                    </div>

                    {/* Overview */}
                    <div>
                        <h2 className="text-lg sm:text-xl font-semibold mb-2">
                            Overview
                        </h2>
                        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                            {description}
                        </p>
                    </div>

                    {/* Highlights */}
                    <div>
                        <h2 className="text-lg sm:text-xl font-semibold mb-3">
                            Highlights
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700 text-sm sm:text-base">
                            {[
                                "Luxury beachfront accommodation",
                                "Visit Uluwatu Temple at sunset",
                                "Private beach dinner experience",
                                "Sunrise trek to Mount Batur",
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-2">
                                    <FaCircleCheck className="text-green-500 w-4 h-4 mt-1" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Booking Card */}
                <div className="bg-white shadow-lg rounded-2xl p-5 sm:p-6 border space-y-4 h-fit lg:sticky lg:top-6">

                    <div>
                        <p className="text-sm text-gray-500">Starting from</p>
                        <h2 className="text-2xl sm:text-3xl font-bold text-blue-600">
                            ${price}
                        </h2>
                        <p className="text-sm text-gray-400">per person</p>
                    </div>

                    <input
                        type="date"
                        defaultValue={departureDate}
                        className="w-full border rounded-lg p-2 text-gray-600 text-sm"
                    />

                    <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-sm sm:text-base">
                        Book Now →
                    </button>

                    <div className="space-y-2 text-xs sm:text-sm text-gray-600">
                        <p>✔ Free cancellation up to 7 days</p>
                        <p>✔ Travel insurance included</p>
                        <p>✔ 24/7 customer support</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
    ;

export default DestinationDetailsCard;