import "./globals.css";

export const metadata = {
  title: "Smart Bookmark App",
  description: "Bookmark manager built with Next.js and Supabase",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
