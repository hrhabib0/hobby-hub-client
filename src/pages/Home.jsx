import React from 'react';
import BannerSlider from '../components/BannerSlider/BannerSlider';
import FeaturedGroups from '../components/FeaturedGroup/FeaturedGroups';
import HowWorks from '../components/HowWorks/HowWorks';

const Home = () => {
    
    return (
        <div>
            <BannerSlider></BannerSlider>
        <FeaturedGroups></FeaturedGroups>
        <HowWorks></HowWorks>
        </div>
    );
};

export default Home;