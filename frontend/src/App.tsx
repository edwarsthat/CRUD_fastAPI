import './App.css'
import Login from './pages/Login'
import useSessionStore from './store/useSessionStore'

function App() {
  const session = useSessionStore(state => state.isAuthenticated)
  return (
    <>
      {session ? null : <Login />}

    </>
  )
}

export default App
