import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://petloversclinic.demo"),
  title: {
    default: "Pet Lover's Clinic & Pet Shop | Veterinary Clinic in Beliaghata, Kolkata",
    template: "%s | Pet Lover's Clinic & Pet Shop",
  },
  description:
    "Premium website mockup for Pet Lover's Clinic & Pet Shop, a trusted veterinary clinic and pet shop on C I T Road, Beliaghata, Kolkata.",
  keywords: [
    "Veterinary clinic in Kolkata",
    "Pet clinic in Beliaghata",
    "Pet doctor Kolkata",
    "Pet shop Kolkata",
    "Dog clinic Kolkata",
    "Cat clinic Kolkata",
    "Online pet consultation",
    "Pet wellness clinic",
  ],
  authors: [{ name: "Pantechsoft" }],
  creator: "Pantechsoft",
  openGraph: {
    title: "Pet Lover's Clinic & Pet Shop",
    description:
      "Compassionate veterinary care, pet wellness, online consultation, and pet shop essentials in Beliaghata, Kolkata.",
    url: "https://petloversclinic.demo",
    siteName: "Pet Lover's Clinic & Pet Shop",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Veterinarian gently caring for a dog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pet Lover's Clinic & Pet Shop",
    description:
      "Modern pet clinic website mockup for appointment generation and local SEO in Kolkata.",
    images: [
      "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  alternates: {
    canonical: "https://petloversclinic.demo",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
