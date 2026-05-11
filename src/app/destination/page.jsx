import DestinationCard from '@/components/ui/DestinationCard';
import React from 'react';

const page =async () => {
    const res = await fetch('http://localhost:5000/destination');
    const destinations = await res.json()

    // console.log(destinations)
    return (
        <div className='w-11/12 mx-auto my-10'>
            <h2 className='text-4xl font-bold mb-5 '>Explore All Destination</h2>
            <div className='grid md:grid-cols-3 sm:grid-cols-2 gap-5'>
                {destinations.map(destination =><DestinationCard key={destination._id} destination={destination}/>)}
            </div>
        </div>
    );
};

export default page;