import "./globals.css";

export const metadata = {
  title: "News App",
  description: "Simple news website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0a1a2f] text-white min-h-screen">{children}</body>
    </html>
  );
}
