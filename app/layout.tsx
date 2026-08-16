import type { Metadata } from "next";
import { Lora, Inter, Poppins, Instrument_Sans } from "next/font/google";
import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--font-primary" });
const inter = Inter({ subsets: ["latin"], variable: "--font-secondary" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
});
const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: {
    default: "AuraCare Maternity",
    template: "%s | AuraCare Maternity",
  },
  description:
    "Exceptional Care for Mother & Child. Nurturing every step of your motherhood with expert medical guidance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${inter.variable} ${poppins.variable} ${instrumentSans.variable}`}
    >
      <body className="font-secondary bg-neutral-background text-text-primary overflow-x-hidden min-h-screen">
        {children}
      </body>
    </html>
  );
}
