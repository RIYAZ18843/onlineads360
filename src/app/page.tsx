import MarketingSection from "@/components/MarketingSection";
import SectionOne from "@/components/SectionOne";
import ToolsSuite from "@/components/ToolsSuite";
import ImageSection from "@/components/ImageSection";
import BodySection from "@/components/BodySection";
import BodySectionTwo from "@/components/BodySectionTwo";
import FrameSection from "@/components/FrameSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
    // Define image paths: div.png, plus div (1) to div (11) excluding 4
    const images = [
        "/div.png",
        ...[1, 2, 3, 5, 6, 7, 8, 9, 10, 11].map(n => `/div (${n}).png`)
    ];

    return (
        <main className="min-h-screen bg-white">
            <MarketingSection />
            <SectionOne />
            <ToolsSuite />

            {/* Stacked Image Sections */}
            {images.map((src, index) => (
                <ImageSection
                    key={index}
                    imageSrc={src}
                    index={index}
                />
            ))}

            <BodySection />
            <BodySectionTwo />
            <FrameSection />
            <FooterSection />
        </main>
    );
}
