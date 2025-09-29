"use client";

import { ArrowRight } from "lucide-react";

const GetInTouch = () => {
    return (
        <section className="md:w-full max-w-[1200px] mx-4 md:mx-auto bg-blue-700 rounded-3xl py-8 px-4 md:py-16 md:px-12 text-center text-white mt-16 mb-16">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-4xl font-bold ">Get In Touch</h2>
                <p className="text-sm md:text-base my-4 md:my-8">
                    Contact us now to enquire our plumbing services, whether you have a commercial project
                    that requires support, or a domestic plumbing task that needs the attention
                    of a trusted professional.
                </p>
                <div>
                    <button className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-5 py-3 rounded-md hover:bg-gray-100 transition cursor-pointer">
                        Book a Professional Plumber <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}

export default GetInTouch;