import './App.css'
import ReviewsTable from './components/ReviewsTable'
import ChatInterface from './components/ChatInterface'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="header-container">
          <div className="header-content">
            <h1>Product Reviews</h1>
            <p>WhatsApp Product Review Collector</p>
          </div>
        </div>
      </header>
      
      <main className="app-main">
        <div className="split-view">
          <div className="split-left">
            <ChatInterface />
          </div>
          <div className="split-right">
            <ReviewsTable />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
