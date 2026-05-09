function AuthLayout({ children }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "url('/src/assets/fond.jpeg') no-repeat center center fixed",
        backgroundSize: "cover"
      }}
    >
      <div
        style={{
          width: "350px",
          padding: "20px",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)"
        }}
      >
        {children}
      </div>
    </div>
  )
}

export default AuthLayout