import { LoginForm } from './LoginForm'

export default function LoginPage() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
      <div className="card" style={{ width: '100%', maxWidth: 380, padding: 32 }}>
        <h1 style={{ marginTop: 0, marginBottom: 24, fontSize: 20 }}>Sign in</h1>
        <LoginForm />
      </div>
    </div>
  )
}
