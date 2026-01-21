import { LinkShortener } from "@/components/link-shortener"
import { AnimatedBackground } from "@/components/animated-background"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 font-mono flex flex-col min-h-screen">
        <header className="flex items-center justify-between px-6 md:px-12 py-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-semibold tracking-tight text-foreground">Shrinkify</span>
          </div>
        </header>

        <div className="flex-1">
          <LinkShortener />
        </div>

        <footer className="px-6 md:px-12 py-10 border-t border-border mt-auto">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold tracking-tight text-foreground">Shrinkify</span>
              </div>

              <div className="flex items-center gap-4">
                <p className="text-center text-sm text-muted-foreground">
                  © 2026 Shrinkify by
                  <Link href="https://syfisrdh.art" className="font-semibold text-primary hover:underline">syfisrdh.art</Link>.
                  All rights reserved.
                </p>
              </div>
            </div>

          </div>
        </footer>
      </div>
    </main>
  )
}