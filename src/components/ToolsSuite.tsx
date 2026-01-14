"use client";

import Image from "next/image";

export default function ToolsSuite() {
    return (
        <section className="w-full bg-white py-16 px-6">
            <div className="max-w-4xl mx-auto flex flex-col items-center">
                <Image
                    src="/assets/tools-heading.png"
                    alt="Plus a full suite of tools to help you scale with ease"
                    width={1000}
                    height={300}
                    className="w-full h-auto object-contain"
                    priority
                />
            </div>
        </section>
    );
}
