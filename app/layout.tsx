import type { Metadata } from "next";
import { headers } from "next/headers";
import { connection } from "next/server";
import { Suspense } from "react";
import "bootstrap/dist/css/bootstrap-grid.min.css";
import "bootstrap/dist/css/bootstrap-utilities.min.css";
import { ScrollReveal } from "@/components/ScrollReveal";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "http";
  return {
  metadataBase: new URL(`${protocol}://${host}`),
  openGraph: { images: [{ url: "/anhbia.jpg", alt: "Pháo hoa Z121" }] },
  twitter: { card: "summary_large_image", images: ["/anhbia.jpg"] },
  title: {
    default: "Cửa hàng Pháo hoa Số 50 Đà Nẵng & Số 3 Huế",
    template: "%s | Cửa hàng Pháo hoa Z121",
  },
  description:
    "Cửa hàng Pháo hoa Số 50 tại Đà Nẵng và Cửa hàng Pháo hoa Số 3 tại Huế phân phối pháo hoa chính hãng Z121.",
  };
}

async function RequestMarker() {
  await connection();
  return null;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi">
      <body>
        <Suspense><RequestMarker /></Suspense>
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
