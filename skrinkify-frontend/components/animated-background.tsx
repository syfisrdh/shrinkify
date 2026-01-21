"use client"

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Base grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary/20 via-primary/5 to-transparent blur-[100px] animate-pulse-glow" />
      <div
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-tl from-emerald-500/15 via-teal-500/5 to-transparent blur-[120px] animate-pulse-glow"
        style={{ animationDelay: "-4s" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-primary/10 via-transparent to-emerald-600/10 blur-[150px] animate-gradient" />

      {/* Floating particles */}
      <div className="absolute top-[10%] left-[15%] w-2 h-2 rounded-full bg-primary/40 animate-float" />
      <div className="absolute top-[20%] right-[20%] w-3 h-3 rounded-full bg-emerald-400/30 animate-float-delayed" />
      <div className="absolute top-[60%] left-[10%] w-2 h-2 rounded-full bg-teal-400/35 animate-float-slow" />
      <div
        className="absolute top-[70%] right-[15%] w-2.5 h-2.5 rounded-full bg-primary/45 animate-float"
        style={{ animationDelay: "-7s" }}
      />
      <div
        className="absolute top-[40%] left-[5%] w-1.5 h-1.5 rounded-full bg-emerald-300/40 animate-float-delayed"
        style={{ animationDelay: "-3s" }}
      />
      <div
        className="absolute top-[30%] right-[8%] w-2 h-2 rounded-full bg-primary/35 animate-float-slow"
        style={{ animationDelay: "-12s" }}
      />
      <div
        className="absolute top-[80%] left-[25%] w-3 h-3 rounded-full bg-teal-500/30 animate-float"
        style={{ animationDelay: "-9s" }}
      />
      <div
        className="absolute top-[15%] left-[60%] w-1.5 h-1.5 rounded-full bg-emerald-400/45 animate-float-delayed"
        style={{ animationDelay: "-6s" }}
      />

      {/* Orbiting elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="animate-orbit">
          <div className="w-1 h-1 rounded-full bg-primary/50" />
        </div>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="animate-orbit-reverse">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/40" />
        </div>
      </div>

      {/* Subtle line accents */}
      <div className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
      <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-emerald-500/10 to-transparent" />
      <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

      {/* Corner glow accents */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gradient-to-br from-primary/10 to-transparent blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-tl from-emerald-600/10 to-transparent blur-[100px]" />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  )
}