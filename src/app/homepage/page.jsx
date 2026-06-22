import Image from "next/image";
import HeroSection from "./HeroSection";
import Header from "../common-components/Header";
import AboutSection from "./AboutSection";

export default function HomePage() {
    return (
        <>
            <Header />
            <HeroSection />
            <AboutSection />
        </>
    );
}
