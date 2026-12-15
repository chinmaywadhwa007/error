/**
 * Pure ambient blurred background for the mobile view.
 * If the popup is ever dismissed after the wait period, tapping anywhere
 * on the blurred screen reopens the popup.
 */
export function BlurredTapScreen({ isModalOpen, isFrozen, onTapScreen }) {
  const handleActivate = () => {
    if (!isModalOpen) {
      onTapScreen()
    }
  }

  return (
    <div
      role="button"
      tabIndex={isModalOpen ? -1 : 0}
      aria-label="Open connect popup"
      inert={isModalOpen}
      aria-hidden={isModalOpen}
      onClick={handleActivate}
      onKeyDown={(event) => {
        if (!isModalOpen && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault()
          handleActivate()
        }
      }}
      className="relative flex min-h-[100dvh] w-full cursor-pointer select-none items-center justify-center overflow-hidden bg-slate-950 focus:outline-none sm:p-6"
    >
      {/* Full-screen ambient blurred backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-emerald-500/30 blur-[100px]" />
        <div className="absolute -right-20 top-1/3 h-96 w-96 rounded-full bg-sky-500/25 blur-[110px]" />
        <div className="absolute -bottom-24 left-1/3 h-96 w-96 rounded-full bg-teal-400/20 blur-[110px]" />
        <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-3xl" />
      </div>

      {/* Mobile-view frame container (full-bleed on phones, mobile width on desktop) */}
      <div
        className={`relative z-10 min-h-[100dvh] w-full max-w-[430px] overflow-hidden transition-transform duration-300 sm:min-h-[820px] sm:max-h-[90dvh] sm:rounded-[36px] sm:border sm:border-white/15 sm:bg-white/[0.03] sm:shadow-2xl sm:backdrop-blur-2xl ${
          isFrozen ? 'scale-[0.985]' : 'scale-100'
        }`}
      />
    </div>
  )
}
