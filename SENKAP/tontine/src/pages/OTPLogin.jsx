import { useState, useEffect } from "react"
import { verifyOTP } from "../services/authService"
import { useNavigate, useLocation } from "react-router-dom"
import AuthLayout from "../layouts/AuthLayout"
import Input from "../components/Input"
import Button from "../components/Button"

function OTPLogin() {
  const location = useLocation()
  const navigate = useNavigate()

  const [error, setError] = useState("")
  const [email, setEmail] = useState(location.state?.email || "")
  const [otp, setOtp] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Si on arrive sans email, on pourrait rediriger vers login
    if (!email && !location.state?.email) setError("Veuillez saisir votre email pour la vérification")
  }, [email, location.state])

  const handleOTP = async () => {
    setError("")

    if (!email || !otp) {
      setError("Veuillez remplir tous les champs")
      return
    }

    if (otp.length !== 6) {
      setError("Le code doit contenir 6 chiffres")
      return
    }

    try {
      setLoading(true)

      // On envoie 'code' au lieu de 'otp' pour correspondre au Serializer
      const res = await verifyOTP({ email, code: otp })

      if (res.data.token) {
        localStorage.setItem("token", res.data.token)
      }

      navigate("/welcome")

    } catch (error) {
      const data = error?.response?.data
      if (data?.error) {
        setError(data.error)
      } else if (data?.code) {
        setError(data.code[0]) // Affiche l'erreur de validation du champ 'code'
      } else {
        setError("OTP incorrect ou expiré")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      <h2>Vérification OTP</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* EMAIL (important pour retry) */}
      <Input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <br />

      <Input
        placeholder="Code OTP"
        value={otp}
        onChange={e => setOtp(e.target.value)}
      />

      <br />

      <Button
        text={loading ? "Vérification..." : "Valider"}
        onClick={handleOTP}
        disabled={loading}
      />

      {/* 🔥 RETOUR FORGOT PASSWORD */}
      <Button
        text="Retour à la connexion"
        onClick={() => navigate("/login")}
      />
      <Button
        text="Pas de compte ? S'inscrire"
        onClick={() => navigate("/")}
      />
    </AuthLayout>
  )
}

export default OTPLogin