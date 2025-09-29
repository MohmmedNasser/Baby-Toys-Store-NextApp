import type { Metadata } from "next";
import { Comfortaa } from "next/font/google";
import "./globals.css";
import Header from "./_components/Header";
import localFont from "next/font/local";
import { Providers } from "./providers";
import Footer from "./_components/Footer";

const comfortaa = Comfortaa({
    variable: "--font-comfortaa",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

const chalkboardSE = localFont({
    src: [
        {
            path: "./fonts/chalkboardSE/ChalkboardSE-Light.woff2",
            weight: "300",
            style: "normal",
        },
        {
            path: "./fonts/chalkboardSE/ChalkboardSE-Regular.woff2",
            weight: "400",
            style: "normal",
        },
        {
            path: "./fonts/chalkboardSE/ChalkboardSE-Bold.woff2",
            weight: "600",
            style: "normal",
        },
    ],
    display: "swap",
    variable: "--font-chalkboardse",
});

export const metadata: Metadata = {
    title: "Baby toys store",
    description: "",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${comfortaa.className} ${chalkboardSE.variable} antialiased`}
            >
                <Providers>
                    <Header />
                    {children}
                    <Footer />
                </Providers>
            </body>
        </html>
    );
}
