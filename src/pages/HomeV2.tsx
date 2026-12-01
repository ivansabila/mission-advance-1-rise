import CourseSectionV2 from "../components/organisms/CourseSectionV2";
import CTASection from "../components/organisms/CTASection";
import HeroSection from "../components/organisms/HeroSection";

const HomeV2 = () => {
    return (
        <div className="w-full flex flex-col gap-6 sm:gap-16">
            <HeroSection />
            <CourseSectionV2 />
            <CTASection />
        </div>
    );
};

export default HomeV2;
