import "./globals.css";

export const metadata = {
  title: "🧰 Tools & Resources Collection",
  description:
    "A curated collection of useful tools and resources for developers",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0a0a0f]">{children}</body>
    </html>
  );
}
