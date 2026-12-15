import type { ReactNode } from "react";
import { Suspense } from "react";
import { connection } from "next/server";

// Own root layout for the admin: no site header, footer, fonts or background.
async function Dynamic({ children }: { children: ReactNode }) {
  await connection();
  return children;
}

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={null}>
          <Dynamic>{children}</Dynamic>
        </Suspense>
      </body>
    </html>
  );
}
