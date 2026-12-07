import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
 
export const metadata: Metadata = {
  title: 'Bienvenido a manualidades el arca',
  description: 'Sitio para cotizaciones de manualidades para eventos y muebles para el hogar o el negocio.',
  // metadataBase: new URL('https://next-learn-dashboard.vercel.sh'),
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});



export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable}  h-full antialiased`}
    >
      <head>
        <link rel="icon" href="logo/elarca.ico" sizes="any" />
      </head>
      <body className="min-h-dvh flex flex-col bg-gradient-to-br from-[#FFE5EC] to-[#E5F4FF]">
        {children}
      </body>
    </html>
  );
}
