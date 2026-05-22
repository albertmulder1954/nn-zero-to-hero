import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Neural Zero to Hero",
  description:
    "Leer neural networks van scratch — gebaseerd op Andrej Karpathy's cursus. Van backpropagation tot GPT-transformers.",
  openGraph: {
    title: "Neural Zero to Hero",
    description: "Leer neural networks van scratch via Karpathy's cursus",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className="h-full">
      <body className="h-full bg-slate-50">
        <div className="flex h-full">
          <Sidebar />
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-4xl mx-auto px-4 pt-14 pb-12 md:pt-6">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
