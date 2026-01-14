"use client";

import Image from "next/image";

export default function NextDevSection() {
    return (
        <section className="w-full bg-white py-16 px-6">
            <div className="max-w-6xl mx-auto flex flex-col items-center">
                <Image
                    src="/assets/website-builder.png"
                    alt="Get a website or online store"
                    width={1200}
                    height={600}
                    className="w-full h-auto object-contain"
                    priority
                />
            </div>
        </section>
    );
}
