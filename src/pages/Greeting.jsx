import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function Greeting() {
  const navigate = useNavigate()

  const [isVisible, setIsVisible] = useState(false)
  const [animateOut, setAnimateOut] = useState(false)
  const [fullName, setFullName] = useState("User")

  useEffect(() => {
    const storedUser = localStorage.getItem("user")

    if (storedUser) {
      const user = JSON.parse(storedUser)
      setFullName(user.fullName || user.name || user.nama || "User")
    }

    const enterTimer = setTimeout(() => {
      setIsVisible(true)
    }, 50)

    const exitTimer = setTimeout(() => {
      setAnimateOut(true)
    }, 2600)

    const navigateTimer = setTimeout(() => {
      navigate("/dashboard")
    }, 3400)

    return () => {
      clearTimeout(enterTimer)
      clearTimeout(exitTimer)
      clearTimeout(navigateTimer)
    }
  }, [navigate])

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-[#F5F7FA] text-[#1F2937]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#C7D8E8,transparent_30%),radial-gradient(circle_at_bottom_left,#D8C9BA,transparent_28%)]"></div>

      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#1B2C45_1px,transparent_1px)] bg-[size:34px_34px]"></div>

      <div
        className={`relative z-10 px-16 py-10 transition-all duration-700 ${
          animateOut
            ? "translate-y-4 opacity-0 blur-sm"
            : isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0 blur-sm"
        }`}
      >
        <h1 className="font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#16253B]">
          JobTracker
        </h1>
      </div>

      <main className="relative z-10 flex flex-1 items-center justify-center px-6 -translate-y-14">
        <div
          className={`w-full max-w-[500px] text-center transition-all duration-700 ${
            animateOut
              ? "scale-95 translate-y-6 opacity-0 blur-md"
              : isVisible
                ? "scale-100 translate-y-0 opacity-100 blur-0"
                : "scale-95 translate-y-4 opacity-0 blur-sm"
          }`}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/55 px-4 py-2 text-xs font-medium text-[#5F7FA3] shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#C9B8A6]"></span>
            Your workspace is ready
          </div>

          <p className="mb-3 text-sm font-medium tracking-wide text-[#5F7FA3]">
            Welcome back,
          </p>

          <h1 className="bg-gradient-to-b from-[#142033] via-[#1B2C45] to-[#6D8195] bg-clip-text pb-2 font-['Plus_Jakarta_Sans'] text-5xl font-extrabold leading-[1.05] tracking-[-0.05em] text-transparent">
            {fullName}
          </h1>

          <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-[#5B6573]">
            Let’s continue organizing your career journey with clarity and calm.
          </p>

          <div className="mt-10 flex items-center justify-center gap-2">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#35506F]"></span>
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#5F7FA3] [animation-delay:200ms]"></span>
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#C9B8A6] [animation-delay:400ms]"></span>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Greeting