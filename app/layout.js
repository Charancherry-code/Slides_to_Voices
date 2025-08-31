// app/layout.js
export const metadata = { title: "Slides → Voice" };

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en"><body>{children}</body></html>
  );
}
