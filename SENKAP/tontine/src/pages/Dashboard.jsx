import { useEffect, useMemo, useState } from "react"
import { getUser } from "../services/authService"
import FadeIn from "../components/ui/FadeIn"
import SidebarItem from "../components/ui/SidebarItem"

const MENU = [
  { key: "next", title: "Prochaine séance", icon: "📅" },
  { key: "profile", title: "Mon profil", icon: "👤" },
  { key: "pay", title: "Cotiser", icon: "💰" },
  { key: "bank", title: "Ma banque scolaire", icon: "🏦" },
  { key: "members", title: "Listes des membres", icon: "👥" }
]

function formatWelcome(user) {
  const gender = (user?.gender || user?.sexe || "").toString().toLowerCase()
  const civility = gender === "f" || gender === "femme" || gender === "female" ? "Mme" : "Mr"

  const lastName = user?.last_name || user?.lastName || ""
  const firstName = user?.first_name || user?.firstName || ""
  const username = user?.username || ""
  const name = user?.name || ""

  const fullName = [lastName, firstName].filter(Boolean).join(" ").trim() || name || username
  return `Bienvenue ${civility} ${fullName || ""}`.trim()
}

function Section({ title, children }) {
  return (
    <div className="bb-panel" aria-label={title}>
      <div className="bb-panel__header">
        <h2 className="bb-panel__title">{title}</h2>
      </div>
      <div className="bb-panel__body">{children}</div>
    </div>
  )
}

function Dashboard() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeKey, setActiveKey] = useState("next")

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        const res = await getUser()
        if (!alive) return
        setUser(res.data)
      } catch { 
        // Token invalide/expiré => on redirige vers login
        if (!alive) return
        localStorage.removeItem("token")
        window.location.href = "/login"
      } finally {
        if (alive) setLoading(false)
      }
    })()

    return () => {
      alive = false
    }
  }, [])

  const welcomeText = useMemo(() => {
    if (!user) return "Bienvenue"
    return formatWelcome(user)
  }, [user])

  return (
    <div className="bb-dashboard">
      <div className="bb-dashboard__bg" aria-hidden="true" />

      <div className="bb-dashboard__layout bb-anim-open">
        {/* Header */}
        <FadeIn delayMs={80} className="bb-dashboard__top">
          <div className="bb-top">
            <div className="bb-top__left">
              <div className="bb-logo">SENKAP</div>
              {user?.profile_picture && (
                <img 
                  src={user.profile_picture} 
                  alt="Profil" 
                  style={{ width: 40, height: 40, borderRadius: '50%', marginRight: 10, objectFit: 'cover', border: '2px solid #44a815' }} 
                />
              )}
              <div className="bb-top__welcome">{welcomeText}</div>
            </div>
            <div className="bb-top__right">
              <div className="bb-chip">Réunion • Tontine</div>
            </div>
          </div>
        </FadeIn>

        <div className="bb-dashboard__content">
          {/* Sidebar */}
          <FadeIn delayMs={140} className="bb-sidebarWrap">
            <aside className="bb-sidebar" aria-label="Navigation">
              <div className="bb-sidebar__title">Menu</div>
              <div className="bb-sidebar__items">
                {MENU.map((item, idx) => (
                  <FadeIn key={item.key} delayMs={idx * 60}>
                    <SidebarItem
                      active={activeKey === item.key}
                      onClick={() => setActiveKey(item.key)}
                      icon={item.icon}
                      title={item.title}
                    />
                  </FadeIn>
                ))}
              </div>

              <div className="bb-sidebar__footer">
                <a
                  className="bb-link"
                  href="/"
                  onClick={() => localStorage.removeItem("token")}
                >
                  Déconnexion
                </a>
              </div>
            </aside>
          </FadeIn>

          {/* Main */}
          <main className="bb-main" aria-label="Contenu">
            {loading ? (
              <FadeIn delayMs={120}>
                <Section title="Chargement...">
                  <div className="bb-skeleton" />
                  <div className="bb-skeleton bb-skeleton--w" />
                </Section>
              </FadeIn>
            ) : (
              <FadeIn delayMs={120}>
                {activeKey === "next" && (
                  <Section title="Prochaine séance">
                    <div className="bb-grid2">
                      <div className="bb-stat">
                        <div className="bb-stat__label">Date</div>
                        <div className="bb-stat__value">—</div>
                      </div>
                      <div className="bb-stat">
                        <div className="bb-stat__label">Lieu</div>
                        <div className="bb-stat__value">—</div>
                      </div>
                    </div>
                    <p className="bb-muted">Les données seront bientôt connectées à l’API.</p>
                  </Section>
                )}

                {activeKey === "profile" && (
                  <Section title="Mon profil">
                    <div className="bb-profile">
                      <div className="bb-profile__row">
                        <div className="bb-profile__k">Photo</div>
                        <div className="bb-profile__v">
                          {user?.profile_picture ? (
                            <img src={user.profile_picture} alt="Profil" style={{ width: 80, height: 80, borderRadius: 8, objectFit: 'cover' }} />
                          ) : (
                            "—"
                          )}
                        </div>
                      </div>
                      <div className="bb-profile__row">
                        <div className="bb-profile__k">Nom</div>
                        <div className="bb-profile__v">{user?.last_name || user?.first_name || user?.username || "—"}</div>
                      </div>
                      <div className="bb-profile__row">
                        <div className="bb-profile__k">Email</div>
                        <div className="bb-profile__v">{user?.email || "—"}</div>
                      </div>
                      <div className="bb-profile__row">
                        <div className="bb-profile__k">Téléphone</div>
                        <div className="bb-profile__v">{user?.phone_number || "—"}</div>
                      </div>
                    </div>
                  </Section>
                )}

                {activeKey === "pay" && (
                  <Section title="Cotiser">
                    <p className="bb-muted">Interface de cotisation à connecter.</p>
                    <div className="bb-grid2">
                      <div className="bb-cardMini">
                        <div className="bb-cardMini__k">Montant</div>
                        <div className="bb-cardMini__v">—</div>
                      </div>
                      <div className="bb-cardMini">
                        <div className="bb-cardMini__k">Statut</div>
                        <div className="bb-cardMini__v">—</div>
                      </div>
                    </div>
                  </Section>
                )}

                {activeKey === "bank" && (
                  <Section title="Ma banque scolaire">
                    <p className="bb-muted">Espace banque scolaire (à connecter).</p>
                  </Section>
                )}

                {activeKey === "members" && (
                  <Section title="Listes des membres">
                    <p className="bb-muted">Liste des membres (à connecter).</p>
                  </Section>
                )}
              </FadeIn>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
