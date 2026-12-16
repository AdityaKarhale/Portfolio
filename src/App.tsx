import { MotionConfig } from 'framer-motion'
import { BootScreen } from './components/boot/BootScreen'
import { Desktop } from './components/desktop/Desktop'
import { useThemeEffect } from './hooks/useThemeEffect'

function App() {
  useThemeEffect()

  return (
    <MotionConfig reducedMotion="user">
      <Desktop />
      <BootScreen />
    </MotionConfig>
  )
}

export default App
