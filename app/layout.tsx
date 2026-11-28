import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Salus | AI Prescription Savings & Medical Debt Advocate",
  description:
    "Salus matches patients and community clinics with copay cards, foundation grants, and draft prior authorization appeal packets for human review.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.className}>
      <body style={{ backgroundColor: "#f7fbf9", color: "#1c2421", margin: 0 }}>
        {children}
      </body>
    </html>
  );
}