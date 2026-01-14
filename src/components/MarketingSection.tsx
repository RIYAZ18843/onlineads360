"use client";

import Image from "next/image";

export default function MarketingSection() {
    return (
        <section className="w-full bg-white flex justify-center py-8">
            <div className="w-full flex-col flex items-center">
                <Image
                    src="/Screenshot 2026-01-14 174931.png"
                    alt="Marketing Section"
                    width={1440}
                    height={600}
                    className="w-full h-auto object-contain"
                />
            </div>
        </section>
    );
}
