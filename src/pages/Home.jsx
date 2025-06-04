import React from 'react';
import BannerSlider from '../components/BannerSlider/BannerSlider';
import FeaturedGroups from '../components/FeaturedGroup/FeaturedGroups';
import HowWorks from '../components/HowWorks/HowWorks';
import Testimonials from '../components/Testimonial/Testimonials';

const Home = () => {
    
    return (
        <div>
            <BannerSlider></BannerSlider>
        <FeaturedGroups></FeaturedGroups>
        <HowWorks></HowWorks>
        <Testimonials></Testimonials>
        </div>
    );
};

export default Home;