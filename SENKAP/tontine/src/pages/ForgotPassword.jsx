import { useState } from "react"
import { forgotPassword } from "../services/authService"
import AuthLayout from "../layouts/AuthLayout"
import Input from "../components/Input"
import Button from "../components/Button"
import { useNavigate } from "react-router-dom"

function ForgotPassword() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async () => {
    setError("")
    try {
      await forgotPassword(email)
      alert("OTP envoyé par email")
    } catch (e) {
      setError(e?.response?.data?.error || "Erreur serveur")
    }
  }

  return (
    <AuthLayout>
      <h2>Mot de passe oublié</h2>
      <Input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <Button text="Envoyer OTP" onClick={handleSubmit} />
      <Button text="connecter avec OTP" onClick={() => navigate("/otp")} />
    </AuthLayout>
  )
}

export default ForgotPassword

