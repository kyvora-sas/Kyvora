import type { Metadata } from "next";

/** Depende de cada transacción: no debe indexarse. */
export const metadata: Metadata = {
  title: "Contribution result",
  robots: { index: false, follow: false },
};

export default function DonationResultLayoutEn({ children }: { children: React.ReactNode }) {
  return children;
}
