import { NextRequest, NextResponse } from "next/server";

export function proxy(req: NextRequest) {
    const authenticated = false;

    console.log('passou aqui...', req.nextUrl.pathname)

    if (req.nextUrl.pathname.startsWith('/dashboard') && !authenticated) {
        return NextResponse.redirect(new URL('/', req.url))
    }

    return NextResponse.next();
}