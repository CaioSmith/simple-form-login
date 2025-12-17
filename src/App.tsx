import { Nav } from "./components/Nav"
import { LoginForm } from "./components/LoginForm"
import { Footer } from "./components/Footer"

function App() {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <Nav />

      <main className="flex items-center justify-center py-24">
        <LoginForm />
      </main>

      <Footer />
    </div>
  )
}

export default App
