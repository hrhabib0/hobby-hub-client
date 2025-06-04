import React, { useEffect, useState } from 'react';
import FeaturedGroup from './FeaturedGroup';

const FeaturedGroups = () => {
    
    
    const [featuredGroups, setFeaturedGroups]=useState([]);
    useEffect(()=>{
        fetch('https://hobby-hub-server-beige-tau.vercel.app/features-group')
        .then(res=>res.json())
        .then(data=>{
            setFeaturedGroups(data)
        })
    })
    return (
        <div className='m-4 lg:m-0'>
            <h1 className='text-xl md:text-2xl lg:text-4xl font-bold text-center my-3'>Features Group</h1>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                {
                    featuredGroups.map(featuredGroup=><FeaturedGroup key={featuredGroup._id} featuredGroup={featuredGroup}></FeaturedGroup>)
                }
            </div>
        </div>
    );
};

export default FeaturedGroups;