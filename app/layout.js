import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: 'Cactus Cute Shop',
  description: 'ร้านขายแคคตัสน่ารักๆ',
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body className="bg-green-50 text-gray-800 min-h-screen flex flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}