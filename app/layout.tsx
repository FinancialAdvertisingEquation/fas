import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { UserProvider } from "./UserContext"; 

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Financial Advertising Equation (FAE)",
  description: "Sistema de recompensas y publicidad descentralizada.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={montserrat.className}>
        <UserProvider>
          <div className="app-container">
            {children}
          </div>
        </UserProvider>
      </body>
    </html>
  );
}