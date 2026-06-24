import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./common-components/Header";
import LoadingScreen from "./common-components/LoadingScreen";
import CustomCursor from "./common-components/CustomCursor";
import AIOrb from "./common-components/AIOrb";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Adithya — Full Stack Developer & Designer",
  description:
    "Portfolio of Adithya — a premium portfolio showcasing creative full-stack development, interactive 3D, and beautiful user experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground selection:bg-violet-500/30 selection:text-violet-200`}
      >
        <LoadingScreen />
        <CustomCursor />
        <AIOrb />
        <Header />
        {children}
      </body>
    </html>
  );
}
