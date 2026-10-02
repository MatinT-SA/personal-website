import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
    const pathname = request.nextUrl.pathname;
    const requestedLocale = pathname.split("/")[1];

    const isValidLocale = routing.locales.some(
        (locale) => locale === requestedLocale,
    );

    const locale = isValidLocale ? requestedLocale : routing.defaultLocale;

    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-app-locale", locale);

    const modifiedRequest = new NextRequest(request, {
        headers: requestHeaders,
    });

    if (pathname === "/" || isValidLocale) {
        return intlMiddleware(modifiedRequest);
    }

    return NextResponse.next({
        request: {
            headers: requestHeaders,
        },
    });
}

export const config = {
    matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
