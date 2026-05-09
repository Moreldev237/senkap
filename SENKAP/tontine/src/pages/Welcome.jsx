import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function Welcome() {
  const [step, setStep] = useState(1)
  const [acceptedRules, setAcceptedRules] = useState(() =>
    localStorage.getItem("senkap_rules_accepted") === "true"
  )

  const navigate = useNavigate()

  useEffect(() => {
    const accepted = localStorage.getItem("senkap_rules_accepted") === "true"
    if (accepted) navigate("/dashboard", { replace: true })
  }, [navigate])

  const nextStep = () => {
    if (step < 3) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const finish = () => {
    if (!acceptedRules) {
      alert("Vous devez accepter les règles")
      return
    }

    localStorage.setItem("senkap_rules_accepted", "true")
    navigate("/dashboard")
  }

  return (
    <div style={styles.container}>

      {/* 🔥 PROGRESS BAR */}
      <div style={styles.progressContainer}>
        <div style={{ ...styles.progressBar, width: `${(step / 3) * 100}%` }} />
      </div>

      <p style={{ textAlign: "center", marginBottom: "20px" }}>
        Étape {step} / 3
      </p>

      {/* SLIDE 1 */}
      {step === 1 && (
        <div style={styles.card}>
          <h2> Bienvenue sur SENKAP</h2>
          <p>
            Application de cotisation  adaptée aux tontines camerounaises 🇨🇲
          </p>
          <p>
            Gérez vos réunions, cotisations et membres en toute transparence.
          </p>
        </div>
      )}

      {/* SLIDE 2 */}
{step === 2 && (
  <div style={styles.card}>
    <h2> Comment fonctionne SENKAP</h2>

    

    <ol style={{ textAlign: "left" }}>
      <li>📅 La réunion est fixée à une date précise (hebdomadaire ou mensuelle)</li>
<br />
      <li>👥 Tous les membres doivent être présents ou représentés</li>
<br />
      <li>💰 Chaque membre cotise un montant fixé à l’avance par les présidents</li>
<br />
      <li>🧾 La caisse est vérifiée publiquement devant tous les membres</li>
<br />
      <li>⏰ Les paiements doivent être faits avant la clôture de la réunion</li>
<br />
      <li>⚠️ Les retards ou absences peuvent entraîner des pénalités</li>
<br />       <li>🏆 Le gagnant du mois reçoit la caisse totale</li>
<br />
      <li>📊 Tout est enregistré pour assurer la transparence du groupe</li>
    </ol>

    
  </div>
)}
{/* SLIDE 3 */}
{step === 3 && (
  <div style={styles.card}>
    <h2> Règles de SENKAP</h2>

    <p>
      Pour garantir la transparence et la discipline dans les tontines,
      chaque membre doit respecter les règles suivantes :
    </p>

    <div style={styles.rulesBox}>
      <p>⛔ Retard à la réunion = pénalité définie par le groupe</p>

      <p>⛔ Absence non justifiée = sanction ou perte de droit sur la cotisation</p>

      <p>💰 Paiement obligatoire avant la clôture de la réunion</p>

      <p>👥 Présence recommandée ou représentation validée</p>

      <p>🧾 Toute cotisation est enregistrée et visible par tous les membres</p>

      <p>📊 La caisse est contrôlée publiquement à chaque réunion</p>

      <p>🔁 Aucun retrait ou modification sans validation du groupe</p>

      <p>⚖️ Les décisions du groupe sont finales et respectées par tous</p>

      <p>🚫 Toute tentative de fraude entraîne exclusion possible</p>
    </div>

    <p style={{ marginTop: "15px", fontWeight: "bold" }}>
      👉 SENKAP garantit la transparence, la confiance et la sécurité des cotisations.
    </p>

    <label style={{ display: "block", marginTop: "15px" }}>
      <input
        type="checkbox"
        checked={acceptedRules}
        onChange={() => setAcceptedRules(!acceptedRules)}
      />
      {" "} J’ai lu, compris et j’accepte les règles SENKAP
    </label>
  </div>
)}

      {/* NAVIGATION */}
      <div style={styles.buttons}>
        {step > 1 && (
          <button style={styles.btnSecondary} onClick={prevStep}>
            Retour
          </button>
        )}

        {step < 3 && (
          <button style={styles.btnPrimary} onClick={nextStep}>
            Suivant
          </button>
        )}

        {step === 3 && (
          <button
            style={{
              ...styles.btnPrimary,
              backgroundColor: acceptedRules ? "#459222" : "#ccc"
            }}
            disabled={!acceptedRules}
            onClick={finish}
          >
            Entrer dans SENKAP
          </button>
        )}
      </div>
    </div>
  )
}

/* 🎨 STYLES */
const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "20px",
    background: "#f1f2f3"
  },

  progressContainer: {
    width: "100%",
    height: "6px",
    background: "#8bc0ae",
    borderRadius: "10px",
    marginBottom: "20px",
    overflow: "hidden"
  },

  progressBar: {
    height: "100%",
    background: "#459222",
    transition: "width 0.3s ease"
  },

  card: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    textAlign: "center",
    animation: "fadeIn 0.3s ease"
  },

  rulesBox: {
    textAlign: "left",
    background: "#f9f9f9",
    padding: "10px",
    borderRadius: "8px"
  },

  buttons: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px"
  },

  btnPrimary: {
    padding: "10px 20px",
    backgroundColor: "#44a815",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  btnSecondary: {
    padding: "10px 20px",
    backgroundColor: "#ada79f",
    color: "black",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
}

export default Welcome