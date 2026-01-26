import type { Metadata } from "next";
// Supports weights 100-900
import '@fontsource-variable/montserrat';
import '@fontsource/fusion-pixel-10px-proportional-tc';
import "./globals.css";
import { Toast } from "@/module/common/components/toast";
import { LayoutClient } from "./layoutClient";
import { createClient } from "@/supabase/server";


export const metadata: Metadata = {
  title: "Chess Project",
  description: "Chess Project",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const client = await createClient()

  const user = await client.auth.getUser()

  return (
    <html lang="en">
      <body
        data-theme="chess"

      >
        <LayoutClient
          user={user.data.user}
        >
          <Toast />
          {children}
        </LayoutClient>
      </body>
    </html>
  );
}
