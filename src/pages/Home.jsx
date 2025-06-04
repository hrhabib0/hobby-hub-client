import React from 'react';
import BannerSlider from '../components/BannerSlider/BannerSlider';
import FeaturedGroups from '../components/FeaturedGroup/FeaturedGroups';
import HowWorks from '../components/HowWorks/HowWorks';
import Testimonials from '../components/Testimonial/Testimonials';
import { Fade, Slide, Zoom } from 'react-awesome-reveal';

const Home = () => {

    return (
        <div>
            <BannerSlider></BannerSlider>
            <Slide triggerOnce>
                <FeaturedGroups></FeaturedGroups>
            </Slide>

            <Slide direction='right' triggerOnce>
                <HowWorks></HowWorks>
            </Slide>
            <Testimonials></Testimonials>
        </div>
    );
};

export default Home;