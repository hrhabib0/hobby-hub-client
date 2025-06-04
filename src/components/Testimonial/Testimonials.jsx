import React from 'react';

import { Navigation, Pagination, Autoplay } from 'swiper/modules';
// import Swiper and modules styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Swiper, SwiperSlide } from 'swiper/react';

const Testimonials = () => {
    return (
        <div className='my-6'>
            <h1 className='text-xl md:text-2xl lg:text-4xl font-bold text-center my-3'>Testimonials</h1>
            <Swiper
                modules={[Navigation, Autoplay]}
                spaceBetween={30}
                slidesPerView={3}
                // navigation
                // pagination={{ clickable: true }}
                autoplay={{ delay: 2000 }}
                loop={true}
            >
                <SwiperSlide>
                    <div className="border-1 rounded-2xl p-3 text-center mx-5 sm:mx-3 xl:mx-0">
                        <img src={'https://randomuser.me/api/portraits/women/68.jpg'} alt="" className="rounded-full mx-auto" />
                        <h1 className="font-bold">Ayesha Rahman</h1>
                        <p>“HobbyHub helped me find a local painting group that meets every weekend. It's been a game changer for my creativity and social life!”</p>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="border-1 rounded-2xl p-3 text-center mx-5 sm:mx-3 xl:mx-0">
                        <img src={'https://randomuser.me/api/portraits/men/22.jpg'} alt="" className="rounded-full mx-auto" />
                        <h1 className="font-bold">Tanvir Hasan</h1>
                        <p>“As someone new to the city, joining a hiking group through HobbyHub made it easy to make friends who share the same passion.”</p>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="border-1 rounded-2xl p-3 text-center mx-5 sm:mx-3 xl:mx-0">
                        <img src={'https://randomuser.me/api/portraits/men/31.jpg'} alt="" className="rounded-full mx-auto" />
                        <h1 className="font-bold">Rahul Chowdhuri</h1>
                        <p>“The platform is super easy to use. I created a book club in minutes and now we have 12 active members!”</p>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="border-1 rounded-2xl p-3 text-center mx-5 sm:mx-3 xl:mx-0">
                        <img src={'https://randomuser.me/api/portraits/men/55.jpg'} alt="" className="rounded-full mx-auto" />
                        <h1 className="font-bold">Akash Rahman</h1>
                        <p>“I joined a weekend cooking group and it's now the highlight of my week. Great community and very well organized.”</p>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>

    );
};

export default Testimonials;