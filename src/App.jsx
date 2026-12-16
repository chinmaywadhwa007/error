import { MotionConfig } from 'framer-motion'
import { useEffect } from 'react'
import { Toaster } from 'sonner'
import { ContactPage } from './components/ContactPage'
import { EntryConnectModal } from './components/EntryConnectModal'
import { siteConfig } from './config/siteConfig'
import { useContactActions } from './hooks/useContactActions'
import { useContactModal } from './hooks/useContactModal'

export default function App() {
  const { isOpen, isFrozen, notificationTick, isMuted, open, dismiss, toggleMute } =
    useContactModal({
      initialOpen: true,
      freezeDurationSeconds: siteConfig.modal.freezeDurationSeconds,
      notificationIntervalMs: siteConfig.modal.notificationIntervalMs,
    })
  const { showLiveNotification } = useContactActions()

  useEffect(() => {
    showLiveNotification(notificationTick)
  }, [notificationTick, showLiveNotification])

  return (
    <MotionConfig reducedMotion="user">
      <Toaster
        position="top-center"
        richColors
        closeButton
        visibleToasts={2}
        expand={false}
        gap={8}
        offset={12}
        mobileOffset={12}
        duration={4500}
        style={{
          pointerEvents: 'auto',
          width: 'calc(100vw - 24px)',
          maxWidth: '368px',
          marginInline: 'auto',
        }}
        toastOptions={{ style: { pointerEvents: 'auto', width: '100%' } }}
      />

      <ContactPage isModalOpen={isOpen} onOpenModal={open} />

      <EntryConnectModal
        isOpen={isOpen}
        isFrozen={isFrozen}
        notificationTick={notificationTick}
        isMuted={isMuted}
        onToggleMute={toggleMute}
        onDismiss={dismiss}
      />
    </MotionConfig>
  )
}
