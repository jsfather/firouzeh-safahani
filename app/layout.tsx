import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";

export const metadata: Metadata = {
  title: "فیروزه صفاهانی - هنرمند حرفه‌ای ناخن",
  description:
    "هنر ناخن زیبا و خدمات حرفه‌ای مراقبت از ناخن توسط فیروزه صفاهانی. طراحی‌های زیبا، کیفیت استثنایی و توجه به جزئیات.",
  keywords: [
    "طراحی ناخن",
    "سالن ناخن",
    "مانیکور",
    "ناخن هنری",
    "فیروزه صفاهانی",
    "ناخن حرفه‌ای",
    "کاشت ناخن",
    "ناخن ژل",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className="antialiased font-vazirmatn">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
