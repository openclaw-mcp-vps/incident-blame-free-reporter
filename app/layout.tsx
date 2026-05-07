import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Incident Blame-Free Reporter — Generate Blame-Free Incident Reports",
  description: "Analyze incident timelines and generate structured, blame-free post-mortem reports focused on system improvements and process gaps."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="27a65c68-54da-4883-a9cb-cb9403e9dddc"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
