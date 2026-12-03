import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { RootShell } from "@/components/layout/RootShell";
import { rootMetadata } from "@/lib/metadata";

export const metadata: Metadata = rootMetadata("ur");

export const viewport: Viewport = {
  themeColor: "#542E32",
  colorScheme: "light",
};

export default function UrduRootLayout({ children }: { children: ReactNode }) {
  return <RootShell locale="ur">{children}</RootShell>;
}
