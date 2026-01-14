"use client";

import Image from "next/image";

interface ImageSectionProps {
    imageSrc: string;
    index: number;
}

export default function ImageSection({ imageSrc, index }: ImageSectionProps) {
    return (
        <section className="w-full bg-white">
            <div className="w-full flex flex-col items-center">
                <Image
                    src={imageSrc}
                    alt={`Section ${index}`}
                    width={1440}
                    height={800}
                    className="w-full h-auto object-contain"
                    priority={index < 2} // Prioritize loading for the first couple of images
                />
            </div>
        </section>
    );
}
