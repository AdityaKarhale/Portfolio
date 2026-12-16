import { MotionConfig } from 'framer-motion'
import { Desktop } from './components/desktop/Desktop'
import { useThemeEffect } from './hooks/useThemeEffect'

function App() {
  useThemeEffect()

  return (
    <MotionConfig reducedMotion="user">
      <Desktop />
    </MotionConfig>
  )
}

export default App
