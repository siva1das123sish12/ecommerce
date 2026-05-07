import "./globals.css";
import Navbar from "../components/navbar";
import { CartProvider } from "../context/context";
import Footer from "../components/Footer";

export const metadata = {
  title: "E-Commerce Store",
  description: "Next.js learning project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
