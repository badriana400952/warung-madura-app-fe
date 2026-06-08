import { Outfit } from 'next/font/google';
import './globals.css';
import "flatpickr/dist/flatpickr.css";
import { SidebarProvider } from '@/context/SidebarContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { AppToaster } from '@/components/Toaster';
import { GlobalProvider } from '@/context/VariabelContext';

const outfit = Outfit({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${outfit.className} dark:bg-gray-900`}>
        <ThemeProvider>
          <AppToaster />
           <GlobalProvider>
          <SidebarProvider>{children}</SidebarProvider>
          </GlobalProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
