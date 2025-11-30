import "./globals.css";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ScrollProgress } from "@/components/animations/ScrollProgress";

export const metadata = {
  title: "Your Name - Portfolio",
  description: "Full-stack developer and designer portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="cursor-none font-inter">
        <CustomCursor />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}