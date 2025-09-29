'use client'

import { ChevronDown, ChevronUp } from 'lucide-react';
import React, { useState } from 'react'

const faqs = [
    {
        question: "Do plumbers deal with heating?",
        answer:
            "Some of our local plumbers are also gas registered and experienced working on heating systems, bathrooms and kitchens.",
    },
    {
        question: "Do you charge a call out fee?",
        answer: "We do not charge a call out fee. We charge a fixed price for the job, which includes labour and parts.",
    },
    {
        question: "How quickly can your company send out an engineer?",
        answer: "We aim to send out an engineer within 1 hour of your call.",
    },
    {
        question: "What should I do if I get a water leak?",
        answer: "If you get a water leak, you should turn off the water supply and call a plumber immediately.",
    },
];

const FAQSection = () => {

    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    }

    return (
        <div className='mt-20'>

            <h1 className='text-3xl md:text-4xl font-semibold text-center'>Frequently asked questions</h1>

            <div className="w-full max-w-3xl px-4 md:px-0 mx-auto mt-10 md:mt-16">
                {faqs.map((faq, index) => (
                    <div key={index} className="border-b border-gray-200">
                        <button
                            className="w-full flex justify-between items-center py-3 md:py-4 text-left text-base md:text-xl font-semibold text-[#1a1640]"
                            onClick={() => toggle(index)}
                        >
                            {faq.question}
                            {openIndex === index ? (
                                <ChevronUp className="w-5 h-5 text-gray-400 cursor-pointer flex-shrink-0" />
                            ) : (
                                <ChevronDown className="w-5 h-5 text-gray-400 cursor-pointer flex-shrink-0" />
                            )}
                        </button>
                        {openIndex === index && faq.answer && (
                            <div className="pb-3 md:pb-4 text-sm md:text-base text-gray-600">
                                {faq.answer}
                            </div>
                        )}
                    </div>
                ))}
            </div>

        </div>
    )
}

export default FAQSection