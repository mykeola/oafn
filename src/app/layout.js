import "./globals.css";

export const metadata = {
  title: "OAFN - Organic Agriculture Foundation of Nigeria",
  description: "Advancing Organic Agriculture and Agroecology in Nigeria.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}