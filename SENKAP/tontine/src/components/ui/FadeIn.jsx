import { useEffect, useState } from "react"

function FadeIn({ children, className = "", delayMs = 0 }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => setShow(true), delayMs)
    return () => window.clearTimeout(t)
  }, [delayMs])

  return (
    <div className={`bb-fadein ${show ? "bb-fadein--show" : ""} ${className}`.trim()}>
      {children}
    </div>
  )
}

export default FadeIn

