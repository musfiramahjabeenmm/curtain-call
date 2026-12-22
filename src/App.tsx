import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Stage from  './components/Stage'
import SoundToggle from './components/SoundToggle'
import Opening from './screens/Opening'
import Menu from './screens/Menu'
import Booth from './screens/Booth'
import Result from './screens/Result'
import { isMuted, setMuted, unlockAudio } from './lib/sound'

type Screen = 'opening' | 'menu' | 'booth' | 'result'

export default function App() {
  const [screen, setScreen] = useState<Screen>('opening')
  const [shots, setShots] = useState<HTMLCanvasElement[]>([])
  const [muted, setMutedState] = useState(isMuted())

  const toggleMute = () => {
    unlockAudio()
    setMuted(!muted)
    setMutedState(!muted)
  }

  return (
    <Stage>
      <SoundToggle muted={muted} onToggle={toggleMute} />
      <AnimatePresence mode="wait">
        {screen === 'opening' && (
          <Opening
            key="opening"
            onEnter={() => {
              unlockAudio()
              setScreen('menu')
            }}
          />
        )}
        {screen === 'menu' && <Menu key="menu" onSolo={() => setScreen('booth')} />}
        {screen === 'booth' && (
          <Booth
            key="booth"
            onBack={() => setScreen('menu')}
            onDone={(s) => {
              setShots(s)
              setScreen('result')
            }}
          />
        )}
        {screen === 'result' && <Result key="result" shots={shots} onRestart={() => setScreen('menu')} />}
      </AnimatePresence>
    </Stage>
  )
}