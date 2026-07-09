import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { ToastProvider } from '@/components/Toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartSidebar from '@/components/CartSidebar';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['600', '700', '800'],
  display: 'swap',
});

export const metadata = {
  title: 'Suncare Laboratory | When Test Results Demand Accuracy',
  description: 'Book blood tests and wellness packages online with free home collection in Thane West. Painless collection, fast and accurate NABL-level reporting.',
  keywords: 'blood test Thane, home blood collection Thane, diagnostic lab Thane, full body checkup Thane, Suncare Lab',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`} style={{ scrollBehavior: 'smooth' }}>
      <body style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
        <ToastProvider>
          <CartProvider>
            <Header />
            <main>
              {children}
            </main>
            <Footer />
            <CartSidebar />
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
