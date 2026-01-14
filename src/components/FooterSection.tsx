"use client";

import Image from "next/image";

export default function FooterSection() {
    return (
        <footer className="w-full bg-white flex justify-center">
            <div className="w-full flex-col flex items-center">
                <Image
                    src="/footer (1).png"
                    alt="Footer Section"
                    width={1440}
                    height={300}
                    className="w-full h-auto object-contain"
                />
            </div>
        </footer>
    );
}
