import { useState } from "react"
import { register } from "../services/authService"
import { useNavigate } from "react-router-dom"
import AuthLayout from "../layouts/AuthLayout"
import Input from "../components/Input"
import Button from "../components/Button"

function Register() {
  const [lastName, setLastName] = useState("")
  const [firstName, setFirstName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [profilePicture, setProfilePicture] = useState(null)

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // ✅ erreurs
  const [errors, setErrors] = useState({})
  const [globalError, setGlobalError] = useState("")
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleRegister = async () => {
    let newErrors = {}
    if (loading) return;

    // 🔥 reset erreurs
    setErrors({})
    setGlobalError("")

    // ✅ validation frontend
    if (!firstName) newErrors.firstName = "Le prénom est requis"
    if (!email) newErrors.email = "Email requis"
    if (!phone) newErrors.phone = "Téléphone requis"
    if (!password) newErrors.password = "Mot de passe requis"
    if (!confirmPassword) newErrors.confirmPassword = "Confirmation requise"

    if (password && confirmPassword && password !== confirmPassword) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      setLoading(true)
      const formData = new FormData()
      formData.append("first_name", firstName)
      formData.append("last_name", lastName)
      formData.append("email", email)
      formData.append("phone_number", phone)
      formData.append("password", password)
      formData.append("password_confirm", confirmPassword)
      if (profilePicture) formData.append("profile_picture", profilePicture)

      await register(formData)

      // Rediriger vers l'OTP en passant l'email dans l'état de navigation
      navigate("/otp", { state: { email: email } })

    } catch (error) {
      console.log("Erreur backend :", error.response?.data)

      if (error.response && error.response.data) {
        const data = error.response.data
        let newErrors = {}

        if (data.last_name) newErrors.lastName = data.last_name[0]
        if (data.first_name) newErrors.firstName = data.first_name[0]
        if (data.email) newErrors.email = data.email[0]
        if (data.phone_number) newErrors.phone = data.phone_number[0]
        if (data.password) newErrors.password = data.password[0]
        if (data.password_confirm) newErrors.confirmPassword = data.password_confirm[0]

        // 🔥 erreurs globales Django
        if (data.non_field_errors) {
          setGlobalError(data.non_field_errors[0])
        }
        
        // 🔥 erreurs génériques envoyées via Response({'error': ...})
        if (data.error) {
          setGlobalError(data.error)
        }

        if (Object.keys(newErrors).length > 0) {
          setErrors(newErrors)
        } else {
          setGlobalError("Erreur d'inscription")
        }

      } else {
        setGlobalError("Erreur serveur, réessaie.")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      <h2>Inscription</h2>

      {/* Nom */}
      <Input
        placeholder="Nom de famille"
        value={lastName}
        onChange={e => setLastName(e.target.value)}
      />
      {errors.lastName && <p style={{ color: "red" }}>{errors.lastName}</p>}

      {/* Prénom */}
      <Input
        placeholder="Prénom"
        value={firstName}
        onChange={e => setFirstName(e.target.value)}
      />
      {errors.firstName && <p style={{ color: "red" }}>{errors.firstName}</p>}

      {/* Téléphone */}
      <Input
        placeholder="Téléphone"
        value={phone}
        onChange={e => setPhone(e.target.value)}
      />
      {errors.phone && <p style={{ color: "red" }}>{errors.phone}</p>}

      {/* Email */}
      <Input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}

      {/* Photo de profil */}
      <div style={{ margin: "10px 0", textAlign: "left" }}>
        <label style={{ display: "block", marginBottom: "5px", fontSize: "14px" }}>Photo de profil (Optionnel)</label>
        <input
          type="file"
          accept="image/*"
          onChange={e => setProfilePicture(e.target.files[0])}
        />
      </div>

      {/* PASSWORD */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <Input
          placeholder="Mot de passe"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button type="button" onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? "👁️" : "🙈"}
        </button>
      </div>
      {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}

      {/* CONFIRM PASSWORD */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <Input
          placeholder="Confirmer le mot de passe"
          type={showConfirmPassword ? "text" : "password"}
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
        />
        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
          {showConfirmPassword ? "👁️" : "🙈"}
        </button>
      </div>
      {errors.confirmPassword && (
        <p style={{ color: "red" }}>{errors.confirmPassword}</p>
      )}

      {/* erreur globale */}
      {globalError && <p style={{ color: "red" }}>{globalError}</p>}

      <Button text={loading ? "Inscription..." : "S'inscrire"} onClick={handleRegister} disabled={loading} />
      <Button text="Se connecter" onClick={() => navigate("/login")} />
    </AuthLayout>
  )
}

export default Register