import { MotionConfig } from 'framer-motion'
import { Toaster } from 'sonner'
import { BlurredTapScreen } from './components/BlurredTapScreen'
import { EntryConnectModal } from './components/EntryConnectModal'
import { siteConfig } from './config/siteConfig'
import { useScreenFreeze } from './hooks/useScreenFreeze'

export default function App() {
  const { isOpen, isFrozen, cycleId, openWithFreeze, dismiss } = useScreenFreeze({
    initialOpen: true,
    freezeDurationSeconds: siteConfig.popup.freezeDurationSeconds,
    autoCloseAfterUnfreeze: siteConfig.popup.autoCloseAfterUnfreeze,
  })

  return (
    <MotionConfig reducedMotion="user">
      <Toaster position="top-center" richColors closeButton />

      <BlurredTapScreen
        isModalOpen={isOpen}
        isFrozen={isFrozen}
        onTapScreen={() => openWithFreeze(siteConfig.popup.freezeDurationSeconds)}
      />

      <EntryConnectModal
        isOpen={isOpen}
        isFrozen={isFrozen}
        cycleId={cycleId}
        onDismiss={dismiss}
      />
    </MotionConfig>
  )
}
