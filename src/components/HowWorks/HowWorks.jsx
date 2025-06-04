import React from 'react';
import { MdExplore, MdJoinInner, MdPlusOne } from 'react-icons/md';

const HowWorks = () => {
    return (
        <div className='my-10'>
            <h1 className='text-xl md:text-2xl lg:text-4xl font-bold text-center my-3'>How It Works</h1>
            <div className='grid grid-cols-1 md:grid-cols-3'>
                <div className="card card-side bg-base-100 shadow-sm">
                    <div className="card-body">
                        <div className='flex gap-3 items-center'>
                            <MdExplore size={25}></MdExplore>
                            <h2 className="card-title">Explore Group</h2>
                        </div>

                        <p>First you explore all the hobby groups and then if you like any of them then you can click the join button and join to the group.</p>

                    </div>
                </div>
                <div className="card card-side bg-base-100 shadow-sm">
                    <div className="card-body">
                        <div className='flex gap-3 items-center'>
                            <MdJoinInner size={25}></MdJoinInner>
                            <h2 className="card-title">Join & Connect</h2>
                        </div>

                        <p>If you found your desire group then you can join and connect with the people.</p>

                    </div>
                </div>
                <div className="card card-side bg-base-100 shadow-sm">
                    <div className="card-body">
                        <div className='flex gap-3 items-center'>
                            <MdPlusOne size={25}></MdPlusOne>
                            <h2 className="card-title">Create Group</h2>
                        </div>

                        <p>If you want to create your own group then you can go to create group page from navbar and then create your own group.</p>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowWorks;