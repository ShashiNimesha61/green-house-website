import React from 'react'
import { assets, features } from '../assets/assets'

const BottomBanner = () => {
    return (
        <div className="relative mt-24">
            {/* Banner Images */}
            <img src={assets.bottom_Banner_Image} alt="banner" className="w-full hidden md:block object-cover max-h-[350px] md:max-h-[400px] lg:max-h-[500px]" />
            <img src={assets.bottom_Banner_Image_sm} alt="banner" className="w-full md:hidden object-cover max-h-[200px] sm:max-h-[250px]" />

            {/* Overlay Content */}
            <div className="absolute inset-0 flex flex-col items-center md:items-end justify-center pt-10 md:pt-0 md:pr-24 px-4">
                <h1 className="text-2xl md:text-3xl font-semibold text-primary mb-6 text-center md:text-right drop-shadow">
                    Why we are the Best
                </h1>
                <div className="w-full max-w-md md:max-w-lg space-y-4">
                    {features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-4 bg-white/80 rounded-lg p-2 md:p-3 shadow-sm">
                            <img src={feature.icon} alt={feature.title} className="md:w-11 w-9" />
                            <div>
                                <h3 className="text-lg md:text-xl font-semibold">{feature.title}</h3>
                                <p className="text-gray-500/80 text-xs md:text-sm">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default BottomBanner;