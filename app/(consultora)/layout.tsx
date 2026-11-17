import type { ReactNode } from "react";
import { AuthProvider } from "@/components/consultora/AuthProvider";

export default function LayoutConsultora({
  children,
}: {
  children: ReactNode;
}) {
  return <AuthProvider>{children}</AuthProvider>;
}
