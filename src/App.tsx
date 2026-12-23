import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Stage from './components/Stage'
import SoundToggle from './components/SoundToggle'
import Opening from './screens/Opening'
import Menu from './screens/Menu'
import Booth from './screens/Booth'
import Result from './screens/Result'
import Share from './screens/Share'
import Join from './screens/Join'
import type { FilterId } from './lib/filters'
import { isMuted, setMuted, unlockAudio } from './lib/sound'

type Screen = 'opening' | 'menu' | 'booth' | 'result' | 'share'

export default function App() {
  const [screen, setScreen] = useState<Screen>('opening')
  const [shots, setShots] = useState<HTMLCanvasElement[]>([])
  const [muted, setMutedState] = useState(isMuted())
  const [half, setHalf] = useState(false)
  const [filterId, setFilterId] = useState<FilterId>('noir')
  const [joinId, setJoinId] = useState(() => new URLSearchParams(window.location.search).get('s'))

  const toggleMute = () => {
    unlockAudio()
    setMuted(!muted)
    setMutedState(!muted)
  }

  const openBooth = (isHalf: boolean) => {
    setHalf(isHalf)
    setScreen('booth')
  }
  const exitJoin = () => {
  window.history.replaceState(null, '', '/')
  setJoinId(null)
  setScreen('menu')
}

  return (
    <Stage>
      <SoundToggle muted={muted} onToggle={toggleMute} />
      {joinId && screen !== 'opening' ? (
      <Join id={joinId} onExit={exitJoin} />
         ) : (
      <AnimatePresence mode="wait">
        {screen === 'opening' && (
          <Opening key="opening" onEnter={() => { unlockAudio(); setScreen('menu') }} />
        )}
        {screen === 'menu' && (
          <Menu key="menu" onSolo={() => openBooth(false)} onHalf={() => openBooth(true)} />
        )}
        {screen === 'booth' && (
          <Booth
            key="booth"
            half={half}
            onBack={() => setScreen('menu')}
            onDone={(s, f) => {
              setShots(s)
              setFilterId(f)
              setScreen(half ? 'share' : 'result')
            }}
          />
        )}
        {screen === 'result' && <Result key="result" shots={shots} onRestart={() => setScreen('menu')} />}
        {screen === 'share' && (
          <Share key="share" shots={shots} filter={filterId} onRestart={() => setScreen('menu')} />
        )}
      </AnimatePresence>
         )}
    </Stage>
  )
}
