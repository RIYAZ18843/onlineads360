"use client";

import Image from "next/image";

export default function SectionOne() {
    return (
        <section className="w-full bg-white flex justify-center py-8">
            <div className="w-full flex-col flex items-center">
                <Image
                    src="/section (1) - Copy.png"
                    alt="Section One"
                    width={1440}
                    height={300}
                    className="w-full h-auto object-contain"
                />
            </div>
        </section>
    );
}
