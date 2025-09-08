import { NextResponse, NextRequest } from "next/server";

export const middleware = async (request: NextRequest) => {
    const token = request.cookies.get("token")?.value;
    const role = request.cookies.get("role")?.value;
    const { pathname } = request.nextUrl;

    // Jika pengguna mencoba mengakses halaman root, arahkan ke login
    if (pathname === "/") {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    // Middleware untuk MANAGER
    if (pathname.startsWith("/manager")) {
        if (!token || !role || role !== "MANAGER") {
            return NextResponse.redirect(new URL("/login", request.url));
        }
    }

    // Middleware untuk CASHIER
    if (pathname.startsWith("/cashier")) {
        if (!token || !role || role !== "CASHIER") {
            return NextResponse.redirect(new URL("/login", request.url));
        }
    }

    // Jika semua validasi lolos, lanjutkan request
    return NextResponse.next();
};

export const config = {
    matcher: [
        "/manager/:path*", // Middleware untuk semua halaman di bawah /manager
        "/cashier/:path*", // Middleware untuk semua halaman di bawah /cashier
        "/" // Middleware untuk root (mengarah ke /login)
    ],
};
