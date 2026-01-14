"use client";

import Image from "next/image";

export default function FrameSection() {
    return (
        <section className="w-full bg-white flex justify-center">
            <div className="w-full flex-col flex items-center">
                <Image
                    src="/Frame (4).png"
                    alt="Frame Section"
                    width={1440}
                    height={400}
                    className="w-full h-auto object-contain"
                />
            </div>
        </section>
    );
}
