export { default } from "next-auth/middleware";

// Tentukan halaman mana yang ingin dilindungi
export const config = { matcher: ["/dashboard", "/", "/assets/:path*"] };