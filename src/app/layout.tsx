// Utils
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

// Next
import type { Metadata } from "next";
import { Ubuntu, Inter } from "next/font/google";

// Components
import Footer from "../app/components/general/Footer";
import { cn } from "@/lib/utils";
import Loader from "./components/general/LoadingGif";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const ubuntu = Ubuntu({
  variable: "--font-ubuntu",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"], // eller fx "400"
});

export const metadata: Metadata = {
  title: "NightClub",
  description: "Night Club's official website",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        ubuntu.variable,
        "font-sans",
        inter.variable,
      )}
    >
      <body className="min-h-1vh min-h-full">
        <TooltipProvider>
          <Loader>
            <main className="">{children}</main>
            <Footer />
          </Loader>
        </TooltipProvider>
      </body>
    </html>
  );
}
