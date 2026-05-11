import DestinationDetailsCard from '@/components/ui/DestinationDetailsCard';
import React from 'react';

const DestinationDetailsPage = async({params}) => {
    const {id} = await params;
    const res = await fetch(`http://localhost:5000/destination/${id}`);
    const destination = await res.json()
    return (
        <div className='w-11/12 mx-auto my-10'>
            <DestinationDetailsCard destination={destination} />
        </div>
    );
};

export default DestinationDetailsPage;