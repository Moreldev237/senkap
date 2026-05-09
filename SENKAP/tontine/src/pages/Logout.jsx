<button onClick={() => {
  localStorage.removeItem("token")
  window.location.href = "/"
}}>
  Déconnexion
</button>