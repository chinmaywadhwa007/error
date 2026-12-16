import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'

/**
 * Shared contact details block rendered inside both ContactPage and EntryConnectModal.
 */
export function ContactDetailsPanel({ summaryText = siteConfig.brand.summary }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-[13px] leading-relaxed text-zinc-700">{summaryText}</p>

      {/* Quick Feature Pills */}
      <div className="flex flex-wrap gap-1.5">
        {siteConfig.brand.highlights.map((label) => (
          <span
            key={label}
            className="inline-flex items-center gap-1 rounded-full border border-blue-600/20 bg-blue-600/10 px-2.5 py-1 text-[11px] font-semibold text-blue-800"
          >
            <CheckCircle2 className="h-3 w-3 text-blue-700" />
            <span>{label}</span>
          </span>
        ))}
      </div>

      {/* Structured Contact Details */}
      <div className="divide-y divide-black/10 rounded-2xl border border-black/10 bg-white/55 px-3.5 py-0.5">
        <div className="flex items-center gap-2.5 py-2 text-xs font-medium text-zinc-800">
          <Clock className="h-3.5 w-3.5 shrink-0 text-blue-700" />
          <span>{siteConfig.brand.subtitle}</span>
        </div>
        <div className="flex items-center gap-2.5 py-2 text-xs font-medium text-zinc-800">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-700" />
          <span>{siteConfig.brand.location}</span>
        </div>
        <div className="flex items-center gap-2.5 py-2 text-xs font-medium text-zinc-800">
          <Phone className="h-3.5 w-3.5 shrink-0 text-blue-700" />
          <span>{siteConfig.contact.phoneDisplay}</span>
        </div>
        <div className="flex items-center gap-2.5 py-2 text-xs font-medium text-zinc-800">
          <Mail className="h-3.5 w-3.5 shrink-0 text-blue-700" />
          <span>{siteConfig.contact.email}</span>
        </div>
      </div>
    </div>
  )
}
