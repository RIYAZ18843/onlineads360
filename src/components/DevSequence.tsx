"use client";

import Image from "next/image";
import { useRef } from "react";

export default function DevSequence() {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Array of image paths residing in public/
    const images = Array.from({ length: 11 }, (_, i) => `/div (${i + 1}).png`);

    return (
        <section className="w-full bg-white py-16 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                    Development Workflow
                </h2>
                <p className="mt-4 text-lg text-gray-600">
                    From idea to deployment, see how it comes together.
                </p>
            </div>

            <div
                ref={scrollRef}
                className="flex overflow-x-auto gap-6 px-6 pb-8 snap-x snap-mandatory no-scrollbar"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {images.map((src, index) => (
                    <div
                        key={index}
                        className="flex-shrink-0 snap-center first:pl-6 last:pr-6"
                    >
                        <div className="relative h-[400px] w-auto aspect-[4/3] shadow-xl rounded-2xl overflow-hidden border border-gray-100 bg-gray-50">
                            <Image
                                src={src}
                                alt={`Development step ${index + 1}`}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
