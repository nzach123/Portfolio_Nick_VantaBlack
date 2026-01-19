import VoidBackground from './components/VoidBackground'

function App() {
  return (
    <div className="app">
      <VoidBackground />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h1>Nick VantaBlack</h1>
        <p>Cutting through the noise.</p>
      </div>
    </div>
  )
}

export default App
