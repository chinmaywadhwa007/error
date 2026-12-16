import { Calendar, Mail, MapPin, ShieldCheck, Zap } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { useContactActions } from '../hooks/useContactActions'

const HIGHLIGHT_ICONS = {
  ShieldCheck,
  Zap,
  Calendar,
}

/**
 * Shared contact summary, feature pills, and info table rendered inside the frosted sheet.
 */
export function ContactDetailsPanel({ summaryText = siteConfig.brand.summary }) {
  const { emailHref, emailDisplay } = useContactActions()

  return (
    <div className="flex flex-col gap-4">
      <p className="text-[13.5px] leading-relaxed text-slate-700">{summaryText}</p>

      {/* Single-Row Frosted Highlight Pills */}
      <div className="grid grid-cols-3 gap-2">
        {siteConfig.brand.highlights.map((item) => {
          const Icon = HIGHLIGHT_ICONS[item.icon] || ShieldCheck
          return (
            <span
              key={item.id}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/95 bg-white/80 px-2.5 py-1.5 text-[11.5px] font-semibold text-slate-800 shadow-sm"
            >
              <Icon className="h-3.5 w-3.5 shrink-0 text-blue-600" />
              <span className="truncate">{item.label}</span>
            </span>
          )
        })}
      </div>

      {/* Structured Contact Details Box */}
      <div className="divide-y divide-slate-200/80 rounded-2xl border border-white/90 bg-white/60 px-4 shadow-sm">
        <div className="flex items-center gap-3 py-3 text-[13px] font-medium text-slate-800">
          <Calendar className="h-4 w-4 shrink-0 text-slate-600" />
          <span>{siteConfig.brand.subtitle}</span>
        </div>
        <div className="flex items-center gap-3 py-3 text-[13px] font-medium text-slate-800">
          <MapPin className="h-4 w-4 shrink-0 text-slate-600" />
          <span>{siteConfig.brand.location}</span>
        </div>
        <a
          href={emailHref}
          className="flex items-center gap-3 py-3 text-[13px] font-semibold text-blue-700 transition hover:text-blue-800"
        >
          <Mail className="h-4 w-4 shrink-0 text-blue-600" />
          <span>{emailDisplay}</span>
        </a>
      </div>
    </div>
  )
}
