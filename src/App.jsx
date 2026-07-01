import './App.css'
import Inputbox from './components/Inputbox/Inputbox'
import Outputbox from './components/Outputbox/Outputbox'

function App() {
  // two textareas, one for input and one for output
  // similar to google translate
  return (
    <div className="App">
      <Inputbox />
      <Outputbox />
    </div>
  )
}

export default App
