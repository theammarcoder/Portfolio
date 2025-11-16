import type { Metadata } from "next";
import { Baloo_Bhai_2, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const baloo = Baloo_Bhai_2({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amaar Mazhar — Full Stack Web Developer",
  description:
    "Portfolio of Amaar Mazhar, Full Stack Web Developer specialized in Next.js, React, Node.js, and MongoDB.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${baloo.variable} ${poppins.variable} antialiased`}>
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}
