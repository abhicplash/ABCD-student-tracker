import { Inter } from "next/font/google";

import Sidebar from "@/components/Sidebar/Sidebar";
// import Navbar from "@/components/Navbar/Navbar";

import StudentProvider from "@/context/StudentContext";

import "./globals.css";
import Navbar from "@/components/Navbar/Navrbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "LearnLikeABCD | Student Tracker",
  description:
    "Student Management and Performance Tracking System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.variable}>

        <StudentProvider>

          <div className="app-layout">

            <Sidebar />

            <div className="main-content">

              <Navbar />

              <main className="page-content">
                {children}
              </main>

            </div>

          </div>

        </StudentProvider>

      </body>
    </html>
  );
}