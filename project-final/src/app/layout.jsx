import "./globals.css";
import { fontRoboto, fontSegoeUi } from "./font";

export const metadata = {
  title: "Silver River Motor Company",
  description: "Premium vehicle sales and services",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fontRoboto.variable} ${fontSegoeUi.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}