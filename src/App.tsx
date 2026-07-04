import { useState } from 'react'
import './App.css'
import SelectList from './components/SelectList/SelectList'
import { GameLevel } from './types/GameLevel'

function App() {
  const [level , setLevel] = useState<GameLevel>(GameLevel.Medium);
  return (
    <div>
      <h2>
        Обери рівень гри
      </h2>
      <SelectList items={[GameLevel.Easy, GameLevel.Medium, GameLevel.Hard]} renderItem={item => item} onSelect={setLevel}  />

      <h3>Обраний рівенрь:</h3>
      <p>{level}</p>
    </div>
  )
}

export default App
