import { MotionConfig } from 'framer-motion'
import { Toaster } from 'sonner'
import { ContactPage } from './components/ContactPage'
import { EntryConnectModal } from './components/EntryConnectModal'
import { siteConfig } from './config/siteConfig'
import { useContactModal } from './hooks/useContactModal'

export default function App() {
  const { isOpen, isFrozen, notificationTick, popTick, isMuted, open, dismiss, toggleMute } =
    useContactModal({
      initialOpen: true,
      freezeDurationSeconds: siteConfig.modal.freezeDurationSeconds,
      notificationIntervalMs: siteConfig.modal.notificationIntervalMs,
    })

  return (
    <MotionConfig reducedMotion="user">
      <Toaster
        position="top-center"
        richColors
        closeButton
        style={{ pointerEvents: 'auto', maxWidth: 'calc(100vw - 24px)' }}
        toastOptions={{ style: { pointerEvents: 'auto', maxWidth: 'calc(100vw - 24px)' } }}
      />

      <ContactPage
        isModalOpen={isOpen}
        notificationTick={notificationTick}
        onOpenModal={open}
      />

      <EntryConnectModal
        isOpen={isOpen}
        isFrozen={isFrozen}
        notificationTick={notificationTick}
        popTick={popTick}
        isMuted={isMuted}
        onToggleMute={toggleMute}
        onDismiss={dismiss}
      />
    </MotionConfig>
  )
}
