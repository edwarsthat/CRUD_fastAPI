import { useState } from 'react'
import './Login.css'

const Login = () => {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()
        console.log('Login:', { username, password })
    }

    const handleRegister = () => {
        console.log('Ir a registro')
    }

    return (
        <div className="login-container">
            <div className="login-card">
                <h1 className="login-title">Iniciar Sesión</h1>

                <form className="login-form" onSubmit={handleLogin}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="username">
                            Usuario
                        </label>
                        <input
                            id="username"
                            type="text"
                            className="form-input"
                            placeholder="Ingresa tu usuario"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="password">
                            Contraseña
                        </label>
                        <input
                            id="password"
                            type="password"
                            className="form-input"
                            placeholder="Ingresa tu contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">
                        Iniciar Sesión
                    </button>
                </form>

                <div className="divider">
                    <span className="divider-line"></span>
                    <span className="divider-text">o</span>
                    <span className="divider-line"></span>
                </div>

                <button className="btn btn-secondary" onClick={handleRegister}>
                    Registrarse
                </button>
            </div>
        </div>
    )
}

export default Login