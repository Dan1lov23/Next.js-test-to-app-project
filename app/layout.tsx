'use client';

import "./globals.css";

import React from 'react';

import RootProvider from './redux/root provider/RootProvider';
import Header from "@/app/UI components/Header/header/Header";

import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export default function RootLayout({children} : { children: React.ReactNode }) {
    return (
        <html lang="en">
        <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
        {/* Оборачивайте всё в RootProvider, чтобы подключить Redux глобально */}
        <RootProvider>
            <Header />
            {children}
        </RootProvider>
        </body>
        </html>
    );
}