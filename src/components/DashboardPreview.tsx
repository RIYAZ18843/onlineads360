"use client";

import Image from "next/image";

export default function DashboardPreview() {
    return (
        <section className="relative w-full -mt-20 px-6 pb-20 overflow-hidden">
            <div className="relative max-w-7xl mx-auto">
                <div className="relative grid grid-cols-12 gap-8 items-end">

                    {/* Dashboard Mockup Container */}
                    <div className="col-span-12 lg:col-span-8 relative z-10">
                        <div className="relative rounded-xl overflow-hidden shadow-2xl">
                            <Image
                                src="/assets/dashboard.png"
                                alt="Dashboard UI with Analytics"
                                width={800}
                                height={500}
                                className="w-full h-auto object-cover"
                                priority
                            />
                        </div>
                    </div>

                    {/* Person Image (Right) */}
                    <div className="hidden lg:block col-span-4 relative z-20 -mb-20">
                        <div className="relative w-full flex items-end justify-center">
                            <Image
                                src="/assets/person.png"
                                alt="Professional User"
                                width={400}
                                height={500}
                                className="w-full h-auto object-contain scale-110 origin-bottom"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
