'use client'

/**
 * Restrained studio atmosphere between warm architectural travertine light mode
 * and obsidian dark mode. Transitions are composited smoothly by View Transitions API.
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* adaptive base canvas */}
      <div className="absolute inset-0 bg-obsidian" />

      {/* subtle warm sunlit / rim light — upper right */}
      <div
        className="absolute -right-[10%] -top-[12%] h-[70vh] w-[60vw] rounded-full opacity-[0.22] blur-[140px] dark:opacity-[0.14]"
        style={{
          background:
            'radial-gradient(circle, rgba(201,168,106,0.55) 0%, rgba(120,86,42,0.18) 50%, transparent 75%)',
        }}
      />

      {/* faint counter-glow bottom left */}
      <div
        className="absolute -bottom-[20%] -left-[12%] h-[52vh] w-[48vw] rounded-full opacity-[0.12] blur-[130px] dark:opacity-[0.07]"
        style={{
          background:
            'radial-gradient(circle, rgba(160,122,74,0.42) 0%, transparent 70%)',
        }}
      />

      {/* gentle daylight edge tone */}
      <div
        className="absolute inset-0 opacity-100 dark:opacity-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 85% at 35% 40%, rgba(235,227,214,0.35) 0%, transparent 65%)',
        }}
      />

      {/* vignette (dark mode) */}
      <div
        className="absolute inset-0 opacity-0 dark:opacity-100"
        style={{
          background:
            'radial-gradient(ellipse 85% 80% at 50% 45%, transparent 45%, rgba(5,5,4,0.55) 100%)',
        }}
      />

      {/* analog film grain */}
      <div className="grain-overlay absolute inset-0 opacity-[0.036] dark:opacity-[0.032]" />
    </div>
  )
}
