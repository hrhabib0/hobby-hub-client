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
            features is here {featuredGroups.length}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                {
                    featuredGroups.map(featuredGroup=><FeaturedGroup featuredGroup={featuredGroup}></FeaturedGroup>)
                }
            </div>
        </div>
    );
};

export default FeaturedGroups;