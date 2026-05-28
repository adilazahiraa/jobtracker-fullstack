import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

function Login() {
  const navigate = useNavigate()

  const [isLeaving, setIsLeaving] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = async (e) => {
    e.preventDefault()

    setError("")

    if (!email || !password) {
      setError("Email dan password wajib diisi")
      return
    }

    try {
      const response = await fetch("http://localhost:5295/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || "Email atau password salah")
        return
      }

      localStorage.setItem("user", JSON.stringify(data.user))

      setIsLeaving(true)

      setTimeout(() => {
        navigate("/greeting")
      }, 700)
    } catch (err) {
      setError("Server sedang bermasalah. Coba lagi beberapa saat.")
    }
  }

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-[#F5F7FA] text-[#1F2937]">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#C7D8E8,transparent_30%),radial-gradient(circle_at_bottom_left,#D8C9BA,transparent_28%)]"></div>

      {/* Texture */}
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#1B2C45_1px,transparent_1px)] bg-[size:34px_34px]"></div>

      {/* Logo */}
      <Link
        to="/"
        className={`relative z-10 px-16 py-10 font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#16253B] transition-all duration-700 ${
          isLeaving ? "translate-y-4 opacity-0 blur-sm" : "opacity-100"
        }`}
      >
        JobTracker
      </Link>

      {/* Main */}
      <main
        className={`relative z-10 flex flex-1 items-center justify-center px-6 -translate-y-12 transition-all duration-700 ${
          isLeaving
            ? "scale-95 translate-y-4 opacity-0 blur-md"
            : "scale-100 opacity-100"
        }`}
      >
        <div className="w-full max-w-[420px]">
          {/* Header */}
          <div className="mb-6 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/55 px-4 py-2 text-xs font-medium text-[#5F7FA3] shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#C9B8A6]"></span>
              Welcome back
            </div>

            <h1 className="bg-gradient-to-b from-[#142033] via-[#1B2C45] to-[#6D8195] bg-clip-text pb-2 font-['Plus_Jakarta_Sans'] text-4xl font-extrabold leading-[1.08] tracking-[-0.05em] text-transparent">
              Sign in to your workspace.
            </h1>

            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#5B6573]">
              Continue tracking your applications and career goals calmly.
            </p>
          </div>

          {/* Card */}
          <div className="relative overflow-hidden rounded-[32px] border border-white/65 bg-white/45 p-5 shadow-[0_24px_70px_rgba(15,23,42,0.10)] backdrop-blur-xl">
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#C7D8E8]/60 blur-2xl"></div>

            <div className="absolute -bottom-12 -left-10 h-28 w-28 rounded-full bg-[#D8C9BA]/55 blur-2xl"></div>

            <form onSubmit={handleLogin} className="relative space-y-3.5">
              {/* Email */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#16253B]">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm text-[#16253B] outline-none transition placeholder:text-[#7B8794] focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
                />
              </div>

              {/* Password */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#16253B]">
                  Password
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm text-[#16253B] outline-none transition placeholder:text-[#7B8794] focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-gradient-to-r from-[#16253B] via-[#35506F] to-[#5F7FA3] py-3 text-sm font-semibold text-white shadow-xl shadow-[#16253B]/10 transition duration-300 hover:-translate-y-1 hover:scale-[1.01]"
              >
                Login
              </button>
            </form>
          </div>

          {/* Footer */}
          <p className="mt-5 text-center text-sm text-[#5B6573]">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-[#35506F] transition hover:text-[#16253B]"
            >
              Create one
            </Link>
          </p>
        </div>
      </main>

      {/* Modal Error */}
      {error && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/20 px-6 backdrop-blur-[2px]">
          <div className="w-full max-w-[340px] rounded-[30px] bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.15)]">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500"></div>
              </div>

              <div className="flex-1">
                <h2 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#16253B]">
                  Login gagal
                </h2>

                <p className="mt-1 text-sm leading-6 text-[#5B6573]">
                  {error}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setError("")}
              className="mt-6 w-full rounded-2xl bg-[#16253B] py-3 text-sm font-semibold text-white transition duration-300 hover:bg-[#253B5A]"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Login