import { useState } from "react"
import { login } from "../services/authService"
import { useNavigate } from "react-router-dom"
import AuthLayout from "../layouts/AuthLayout"
import Input from "../components/Input"
import Button from "../components/Button"

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("") // State for error message
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleLogin = async () => {
    setError("") // Clear previous errors
    if (!email || !password) {
      setError("Veuillez remplir tous les champs")
      return
    }
    if (password.length < 6) {
      setError("Mot de passe trop court")
      return
    }

    try {
      setLoading(true)

      const res = await login({ email, password })

      if (res.data.token) localStorage.setItem("token", res.data.token)

      // Vérifier si les règles ont déjà été acceptées
      const rulesAccepted = localStorage.getItem("senkap_rules_accepted") === "true"
      
      navigate(rulesAccepted ? "/dashboard" : "/welcome")

    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error)
      } else {
        setError("Erreur serveur, réessaie plus tard")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      <h2>Connexion</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <Input
        placeholder="Email"
        onChange={e => setEmail(e.target.value)}
      />

      <div style={{ display: "flex", alignItems: "center" }}>
        <Input
          placeholder="Mot de passe"
          type={showPassword ? "text" : "password"}
          onChange={e => setPassword(e.target.value)}
        />
        <button type="button" onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? "👁️" : "🙈"}
        </button>
      </div>

      <Button
        text={loading ? "Connexion..." : "Se connecter"}
        onClick={handleLogin}
      />

      <Button
        text="Mot de passe oublié"
        onClick={() => navigate("/forgot")}
      />

       <Button
        text="Pas de compte ? S'inscrire"
        onClick={() => navigate("/")}
     />
  </AuthLayout>
    
  )
}

export default Login