import { Button, Card } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaLocationDot } from 'react-icons/fa6';
import { MdArrowOutward } from 'react-icons/md';
import { SlCalender } from 'react-icons/sl';
import { CloseButton } from 'react-toastify';

const DestinationCard = ({ destination }) => {
    const {_id,price,imageUrl,duration,destinationName,country} = destination;
    return (
        <Card className="w-full items-stretch md:flex-col border border-gray-300 group">
            <div className="relative w-full shrink-0 overflow-hidden rounded-2xl ">
                <Image src={imageUrl} alt='image' width={400} height={400} className='w-full h-64 group-hover:scale-105 group-hover:duration-700' />
            </div>
            <div className="flex flex-1 flex-col gap-3">
                <Card.Header className="gap-1">
                    <Card.Description className='flex gap-1 items-center'>
                        <FaLocationDot />
                        {country}
                    </Card.Description>
                    <Card.Title className="pr-8 text-2xl font-bold">{destinationName}</Card.Title>
                    <div className='flex justify-between items-center my-1.5'>
                            <span className="text-xs text-muted flex gap-1 items-center"><SlCalender />{duration}</span> 
                            <h4 className='text-2xl font-medium'>${price}<span className='text-[16px] text-gray-500'>/Person</span></h4>
                        </div>
                </Card.Header>
                <Card.Footer className="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <Link href={`/destination/${_id}`}>
                    <Button variant='ghost' className="w-full sm:w-auto text-blue-600">Book Now <MdArrowOutward /></Button>
                    </Link>
                </Card.Footer>
            </div>
        </Card>
    );
};

export default DestinationCard;