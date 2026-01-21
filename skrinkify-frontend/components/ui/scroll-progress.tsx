"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export function ScrollProgress({ className }: { className?: string }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      if (scrollHeight > 0) {
        const scrolled = window.scrollY / scrollHeight
        setProgress(Math.min(Math.max(scrolled, 0), 1) * 100)
      }
    }

    window.addEventListener("scroll", updateProgress)
    window.addEventListener("resize", updateProgress)
    updateProgress()

    return () => {
      window.removeEventListener("scroll", updateProgress)
      window.removeEventListener("resize", updateProgress)
    }
  }, [])

  return (
    <div className={cn("fixed top-0 right-0 h-full w-1 z-50 bg-secondary/10", className)}>
      <div
        className="w-full bg-primary transition-all duration-75 ease-out shadow-[0_0_10px_var(--primary)] rounded-b-full"
        style={{ height: `${progress}%` }}
      />
    </div>
  )
}
