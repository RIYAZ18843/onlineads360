"use client";

import Image from "next/image";

export default function BodySection() {
    return (
        <section className="w-full bg-white flex justify-center">
            <div className="w-full flex-col flex items-center">
                <Image
                    src="/body.png"
                    alt="Body Section"
                    width={1440}
                    height={800}
                    className="w-full h-auto object-contain"
                />
            </div>
        </section>
    );
}
