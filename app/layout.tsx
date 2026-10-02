import type { ReactNode } from "react";
import type { Viewport } from "next";
import { headers } from "next/headers";

import "@/app/styles/global.css";
import Header from "./components/header/Header";
import { THEME_COLOR } from "@/lib/colors";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const viewport: Viewport = {
    themeColor: THEME_COLOR,
};

export default async function LocaleLayout({
    children,
}: {
    children: ReactNode;
}) {
    const requestHeaders = await headers();
    const locale = requestHeaders.get("x-app-locale") ?? "fa";
    const direction = locale === "fa" ? "rtl" : "ltr";

    return (
        <html lang={locale} dir={direction}>
            <body className="antialiased bg-linear-to-r from-white to-[#ffe6ff] overflow-x-hidden text-black font-shabnam">
                <Header />
                {children}
                <SpeedInsights />
            </body>
        </html>
    );
}
