import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NN Capital | Калькулятор фінансової свободи",
  description: "Розрахуйте потрібний капітал і орієнтовний термін до фінансової цілі.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uk"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
