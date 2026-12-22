import Header from "@/components/header";
import PostHogInit from "@/components/posthog-init";
import ScrollToTop from "@/components/scroll-to-top";
import ThemeSwitch from "@/components/theme-switch";
import ActiveSectionContextProvider from "@/context/active-section-context";
import ThemeContextProvider from "@/context/theme-context";
import { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d){document.documentElement.classList.add("dark")}else{document.documentElement.classList.remove("dark")}}catch(e){}})();`;

export const metadata: Metadata = {
  title: "Karan Yadav",
  description: "Frontend Developer",
  metadataBase: new URL("https://karanyadav.vercel.app/"),

  twitter: {
    card: "summary_large_image",
    creator: "@karann_yadavv",
    title: "Karan Yadav - Frontend Developer",
    images: ["https://karanyadav.vercel.app/opengraph-image.jpg"],
  },
  openGraph: {
    title: "Karan Yadav - Frontend Developer",
    description: "Frontend Developer",
    images: [
      {
        url: "https://karanyadav.vercel.app/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Karan Yadav Portfolio",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} !scroll-smooth`}>
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>
      <body
        className={`font-sans font-normal antialiased text-gray-750 relative mx-auto max-w-4xl bg-gray-100 pt-28 dark:bg-stone-950 dark:text-zinc-200 dark:text-opacity-90 sm:pt-36`}
      >
        <PostHogInit />
        <div className="pointer-events-none absolute left-0 top-0 hidden h-full overflow-hidden border-l-2 border-dashed border-border [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_80%,transparent_100%)] sm:block" />
        <div className="pointer-events-none absolute right-0 top-0 hidden h-full overflow-hidden border-r-2 border-dashed border-border [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_80%,transparent_100%)] sm:block" />

        <ThemeContextProvider>
          <ActiveSectionContextProvider>
            <Header />
            <ScrollToTop />
            {children}
            <ThemeSwitch />
          </ActiveSectionContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
