const colorTokens = [
  { name: 'surface / bone-white', hex: '#F6F2E9', textDark: true },
  { name: 'surface-container-low / stone-grey', hex: '#EDE7DA', textDark: true },
  { name: 'surface-container', hex: '#E4DDD0', textDark: true },
  { name: 'surface-container-high', hex: '#DBD3C4', textDark: true },
  { name: 'on-surface', hex: '#1E2A25', textDark: false },
  { name: 'on-surface-variant', hex: '#55605A', textDark: false },
  { name: 'surface-dark / scrim', hex: '#0F2A22', textDark: false },
  { name: 'surface-dark-elevated', hex: '#16362C', textDark: false },
  { name: 'muted-bronze', hex: '#B08A4A', textDark: true },
  { name: 'bronze-deep', hex: '#7A5C25', textDark: false },
  { name: 'outline-variant', hex: '#D3D4CB', textDark: true },
  { name: 'outline-dark', hex: '#244239', textDark: false },
]

export function DevStyleSheet() {
  return (
    <main className="min-h-screen bg-surface text-on-surface px-5 lg:px-[60px] py-12 lg:py-20">
      <div className="max-w-container mx-auto space-y-16">
        <header className="border-b border-outline-variant pb-8">
          <p className="text-label-eyebrow text-bronze-deep mb-3">LOCAL DEV ONLY · STYLE SHEET</p>
          <h1 className="text-headline-lg text-on-surface">Premdeep Promoters Design System</h1>
          <p className="text-body-md text-on-surface-variant mt-2">
            Token, type-scale, button, and focus-ring verification sheet (excluded from production builds).
          </p>
        </header>

        <section className="space-y-6">
          <h2 className="text-label-eyebrow text-bronze-deep">01 · Color Tokens</h2>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {colorTokens.map((token) => (
              <div key={token.name} className="border border-outline-variant">
                <div
                  className="h-24 flex items-end p-3"
                  style={{ backgroundColor: token.hex }}
                >
                  <span
                    className={`text-label-eyebrow ${token.textDark ? 'text-on-surface' : 'text-on-surface-dark'}`}
                  >
                    {token.hex}
                  </span>
                </div>
                <div className="p-3 bg-surface">
                  <p className="text-body-md text-on-surface">{token.name}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6 border-t border-outline-variant pt-12">
          <h2 className="text-label-eyebrow text-bronze-deep">02 · Type Scale (Cormorant Garamond &amp; Inter 400/500)</h2>
          <div className="space-y-6">
            <div>
              <p className="text-label-eyebrow text-on-surface-variant">display-xl</p>
              <p className="text-display-xl">Spaces built to last.</p>
            </div>
            <div>
              <p className="text-label-eyebrow text-on-surface-variant">headline-lg</p>
              <p className="text-headline-lg">Walk the land. See what we build.</p>
            </div>
            <div>
              <p className="text-label-eyebrow text-on-surface-variant">display-lg</p>
              <p className="text-display-lg">Streets that feel settled from the first morning walk.</p>
            </div>
            <div>
              <p className="text-label-eyebrow text-on-surface-variant">headline-md</p>
              <p className="text-headline-md">Farm House Development</p>
            </div>
            <div>
              <p className="text-label-eyebrow text-on-surface-variant">headline-sm</p>
              <p className="text-headline-sm">PREMDEEP PROMOTERS</p>
            </div>
            <div>
              <p className="text-label-eyebrow text-on-surface-variant">numeral-lg (tabular-nums)</p>
              <p className="text-numeral-lg">01 · 02 · 03 · 04</p>
            </div>
            <div>
              <p className="text-label-eyebrow text-on-surface-variant">body-lg</p>
              <p className="text-body-lg">
                Quiet architecture, natural stone, and measured planning for how Bengaluru lives and works.
              </p>
            </div>
            <div>
              <p className="text-label-eyebrow text-on-surface-variant">body-md</p>
              <p className="text-body-md text-on-surface-variant">
                Private weekend retreats framed by native gardens and open verandas.
              </p>
            </div>
            <div>
              <p className="text-label-eyebrow text-on-surface-variant">label-lg / label-eyebrow</p>
              <p className="text-label-lg">VIEW OUR PROJECTS</p>
              <p className="text-label-eyebrow text-bronze-deep mt-2">BENGALURU · BUILDERS &amp; DEVELOPERS</p>
            </div>
          </div>
        </section>

        <section className="space-y-6 border-t border-outline-variant pt-12">
          <h2 className="text-label-eyebrow text-bronze-deep">03 · Buttons, Radius &amp; Focus States</h2>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="min-h-[52px] px-7 rounded-sm bg-muted-bronze text-on-muted-bronze text-label-lg tracking-[0.12em] hover:brightness-95 transition"
            >
              Primary CTA (52px)
            </button>
            <button
              type="button"
              className="min-h-[52px] px-7 rounded-sm border border-on-surface text-on-surface text-label-lg tracking-[0.12em] hover:bg-surface-container-low transition"
            >
              Secondary Outlined
            </button>
            <button
              type="button"
              className="min-h-[44px] px-6 rounded-sm bg-muted-bronze text-on-muted-bronze text-label-lg tracking-[0.12em]"
            >
              Header Enquire (44px)
            </button>
          </div>

          <div className="bg-surface-dark p-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="min-h-[52px] px-7 rounded-sm bg-muted-bronze text-on-muted-bronze text-label-lg tracking-[0.12em]"
            >
              Dark Band Primary
            </button>
            <button
              type="button"
              className="min-h-[52px] px-7 rounded-sm border border-on-surface-dark text-on-surface-dark text-label-lg tracking-[0.12em]"
            >
              Dark Band Outlined
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}
