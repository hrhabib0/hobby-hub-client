import React from 'react';
// core version + navigation, pagination modules:
// import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
// import Swiper and modules styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import {Swiper, SwiperSlide } from 'swiper/react';
import { Link } from 'react-router';



const BannerSlider = () => {
    return (
        <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            // pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            loop={true}
        >
            <SwiperSlide>
                <div className='mx-3 md:mx-0 py-20 md:py-40 rounded-2xl md:rounded-4xl my-3 md:my-6' style={{
                    backgroundImage: "url('https://i.ibb.co/W4gGPK5p/banner-1.jpg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <div className='px-10 md:px-20 w-full md:max-w-1/2 space-y-3'>
                        <h1 className='text-xl md:text-3xl text-white font-bold '>Here the groups for you</h1>
                        <p className='text-lg md:text-xl text-white font-thin'>If you want to explore your hobbies and connect with people who have the same hobbies as you, go to groups and select yours.</p>
                        <Link to={'/all-groups'}><button className='btn btn-soft btn-secondary'>All Groups</button></Link>
                    </div>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className='mx-3 md:mx-0 py-20 md:py-40 rounded-2xl md:rounded-4xl my-3 md:my-6' style={{
                    backgroundImage: "url('https://i.ibb.co/DD0b0njt/banner-2.jpg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <div className='px-10 md:px-20 w-full md:max-w-1/2 space-y-3'>
                        <h1 className='text-xl md:text-3xl text-white font-bold '>Create Your Own Group</h1>
                        <p className='text-lg md:text-xl text-white font-thin'>Create your own group about your hobby and connect with others people who also like that kind of hobby.</p>
                        <Link to={'/create-group'}><button className='btn btn-soft btn-secondary'>Create Group</button></Link>
                    </div>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className='mx-3 md:mx-0 py-20 md:py-40 rounded-2xl md:rounded-4xl my-3 md:my-6' style={{
                    backgroundImage: "url('https://i.ibb.co/B54Hgcv6/banner-3.jpg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}>
                    <div className='px-10 md:px-20 w-full md:max-w-1/2 space-y-3'>
                        <h1 className='text-xl md:text-3xl text-white font-bold '>Here is the groups You Create</h1>
                        <p className='text-lg md:text-xl text-white font-thin'>Make your groups and connect with the worlds and those people who thinks like you and live like you.</p>
                        <Link to={'/my-group'}><button className='btn btn-soft btn-secondary'>Your Group</button></Link>
                    </div>
                </div>
            </SwiperSlide>
        </Swiper>
    );
};

export default BannerSlider;