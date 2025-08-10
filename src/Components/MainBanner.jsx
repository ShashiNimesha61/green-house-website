import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const MainBanner = () => {
    return (
        <div className="relative w-full pt-45 md:pt-10">
            <img
                src={assets.main_banner_bg}
                alt="banner"
                className="w-full hidden md:block object-cover max-h-[500px]"
            />
            <img
                src={assets.main_banner_bg_sm}
                alt="banner"
                className="w-full md:hidden object-cover max-h-[350px]"
            />

            <div className="absolute inset-0 flex flex-col items-center md:items-start justify-end md:justify-center pb-16 md:pb-0 px-4 md:pl-16 lg:pl-24">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center md:text-left max-w-full md:max-w-xl lg:max-w-2xl leading-tight mb-4">
                    Green House Farming 
                </h1>

                <div className='flex items-center mt-6 font-medium'>
                    <Link
                        to={"/products"}
                        className="group flex items-center gap-2 px-7 md:px-9 py-3 bg-primary hover:bg-primary-dull transition rounded text-white cursor-pointer w-full sm:w-auto justify-center"
                    >
                        Shop Now
                        <img
                            className="md:hidden transition group-focus:translate-x-1 w-6"
                            src={assets.white_arrow_icon}
                            alt="arrow"
                        />
                    </Link>

                    <Link
                        to= {"/products"}
                        className="group hidden md:flex items-center gap-2 px-9 py-3 cursor-pointer"
                    >
                        Explore Deals
                        <img
                            className="transition group-hover:translate-x-1 w-6"
                            src={assets.black_arrow_icon}
                            alt="arrow"
                        />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default MainBanner