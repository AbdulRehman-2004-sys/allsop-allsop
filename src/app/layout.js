import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LiveChat from "@/components/ui/LiveChat";

export const metadata = {
  title: "Allsopp & Allsopp | Award Winning Real Estate Agency Dubai",
  description: "Experience premium Dubai real estate services with Allsopp & Allsopp. Buy, rent, and sell properties with the experts.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main className="">
          {children}
        </main>
        <Footer />
        <LiveChat />
      </body>
    </html>
  );
}
