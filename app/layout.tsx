import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jakartaSans = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "DJV Plumbing | Expert Plumbers in Cape Town",
  description: "From emergency burst pipes to geyser installations, DJV Plumbing delivers fast, licensed, and reliable solutions across Cape Town. 24/7 Emergency Response.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${spaceGrotesk.variable} ${jakartaSans.variable} font-sans antialiased bg-concrete-100`}>
        {children}
      </body>
    </html>
  );
}
