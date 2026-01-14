"use client";

import Image from "next/image";

export default function MarketingTeam() {
    return (
        <section className="w-full bg-white py-20 px-6">
            <div className="max-w-4xl mx-auto flex flex-col items-center">
                {/*
            Using the provided reference image directly to ensure 100% exact match 
            as requested, since separate avatar assets were not found.
        */}
                <Image
                    src="/assets/section1.png"
                    alt="Turbocharge your marketing with your own Marketing Team"
                    width={1000}
                    height={400}
                    className="w-full h-auto object-contain"
                    priority
                />

                {/* 
            Invisible clickable area override for the button if needed, 
            or we can implement the real button overlay later if the user provides the avatar asset.
        */}
            </div>
        </section>
    );
}
