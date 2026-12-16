import { MotionConfig } from 'framer-motion'
import { Toaster } from 'sonner'
import { ContactPage } from './components/ContactPage'
import { EntryConnectModal } from './components/EntryConnectModal'
import { siteConfig } from './config/siteConfig'
import { useContactModal } from './hooks/useContactModal'

export default function App() {
  const { isOpen, notificationTick, isMuted, open, dismiss, toggleMute } = useContactModal({
    initialOpen: false,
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
        isMuted={isMuted}
        onToggleMute={toggleMute}
        onOpenModal={open}
      />

      <EntryConnectModal
        isOpen={isOpen}
        notificationTick={notificationTick}
        isMuted={isMuted}
        onToggleMute={toggleMute}
        onDismiss={dismiss}
      />
    </MotionConfig>
  )
}
