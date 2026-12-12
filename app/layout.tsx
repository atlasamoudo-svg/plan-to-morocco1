"use client";
import "../globals.css";

export const metadata = {
  title: "Plan to Morocco | Discover Morocco",
  description:
    "Explore the Atlas Mountains, Sahara Desert and Marrakech with Plan to Morocco.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
