import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Register() {
  const navigate = useNavigate()

  const [isLeaving, setIsLeaving] = useState(false)

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const [showErrorModal, setShowErrorModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const closeErrorModal = () => {
    setShowErrorModal(false)

    setTimeout(() => {
      setError("")
    }, 300)
  }

  const openErrorModal = (message) => {
    setError(message)
    setShowErrorModal(false)

    setTimeout(() => {
      setShowErrorModal(true)
    }, 10)

    setTimeout(() => {
      closeErrorModal()
    }, 2600)
  }

  const openSuccessModal = (message) => {
    setSuccess(message)
    setShowSuccessModal(false)

    setTimeout(() => {
      setShowSuccessModal(true)
    }, 10)
  }

  const goToLogin = () => {
    setIsLeaving(true)

    setTimeout(() => {
      navigate("/login")
    }, 650)
  }

  const handleRegister = async (e) => {
    e.preventDefault()

    if (!fullName || !email || !password || !confirmPassword) {
      openErrorModal("Semua field wajib diisi")
      return
    }

    if (password !== confirmPassword) {
      openErrorModal("Konfirmasi password tidak cocok")
      return
    }

    try {
      const response = await fetch(
        "http://localhost:5295/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName,
            email,
            password,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        openErrorModal(data.message || "Registrasi gagal")
        return
      }

      openSuccessModal("Akun berhasil dibuat. Mengarahkan ke halaman login...")

      setTimeout(() => {
        setShowSuccessModal(false)
      }, 1200)

      setTimeout(() => {
        setIsLeaving(true)
      }, 1500)

      setTimeout(() => {
        navigate("/login")
      }, 2200)
    } catch (err) {
      openErrorModal("Server sedang bermasalah")
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#F5F7FA] text-[#1F2937]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#C7D8E8,transparent_30%),radial-gradient(circle_at_bottom_left,#D8C9BA,transparent_28%)]"></div>

      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#1B2C45_1px,transparent_1px)] bg-[size:34px_34px]"></div>

      <button
        type="button"
        onClick={() => navigate("/")}
        className={`relative z-10 w-fit px-16 pt-8 pb-4 font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#16253B] transition-all duration-700 ${
          isLeaving ? "translate-y-4 opacity-0 blur-sm" : "opacity-100"
        }`}
      >
        JobTracker
      </button>

      <main
        className={`relative z-10 flex flex-1 items-start justify-center px-6 pt-0 -mt-6 transition-all duration-700 ${
          isLeaving
            ? "scale-95 translate-y-4 opacity-0 blur-md"
            : "scale-100 opacity-100"
        }`}
      >
        <div className="w-full max-w-[375px]">
          <div className="mb-5 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/55 px-4 py-2 text-[11px] font-medium text-[#5F7FA3] shadow-sm backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#C9B8A6]"></span>
              Create account
            </div>

            <h1 className="bg-gradient-to-b from-[#142033] via-[#1B2C45] to-[#6D8195] bg-clip-text pb-1 font-['Plus_Jakarta_Sans'] text-[36px] font-extrabold leading-[1.05] tracking-[-0.05em] text-transparent">
              Start your calm career journey.
            </h1>

            <p className="mx-auto mt-2 max-w-[300px] text-sm leading-6 text-[#5B6573]">
              Create your workspace and organize every opportunity in one place.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[30px] border border-white/65 bg-white/45 p-4 shadow-[0_24px_70px_rgba(15,23,42,0.10)] backdrop-blur-xl">
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#C7D8E8]/60 blur-2xl"></div>
            <div className="absolute -bottom-12 -left-10 h-28 w-28 rounded-full bg-[#D8C9BA]/55 blur-2xl"></div>

            <form onSubmit={handleRegister} className="relative space-y-2.5">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#16253B]">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-2xl border border-white/70 bg-white/75 px-4 py-2.5 text-sm text-[#16253B] outline-none transition placeholder:text-[#7B8794] focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#16253B]">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-2xl border border-white/70 bg-white/75 px-4 py-2.5 text-sm text-[#16253B] outline-none transition placeholder:text-[#7B8794] focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#16253B]">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full rounded-2xl border border-white/70 bg-white/75 px-4 py-2.5 text-sm text-[#16253B] outline-none transition placeholder:text-[#7B8794] focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#16253B]">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full rounded-2xl border border-white/70 bg-white/75 px-4 py-2.5 text-sm text-[#16253B] outline-none transition placeholder:text-[#7B8794] focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
                />
              </div>

              <button
                type="submit"
                className="mt-1 w-full rounded-full bg-gradient-to-r from-[#16253B] via-[#35506F] to-[#5F7FA3] py-3 text-sm font-semibold text-white shadow-xl shadow-[#16253B]/10 transition duration-300 hover:-translate-y-0.5 hover:scale-[1.01]"
              >
                Create Account
              </button>
            </form>
          </div>

          <p className="mt-4 text-center text-sm text-[#5B6573]">
            Already have an account?{" "}
            <button
              type="button"
              onClick={goToLogin}
              className="font-semibold text-[#35506F] transition hover:text-[#16253B]"
            >
              Login
            </button>
          </p>
        </div>
      </main>

      {error && (
        <div
          onClick={closeErrorModal}
          className={`fixed inset-0 z-[999] flex items-center justify-center bg-black/20 px-6 backdrop-blur-[2px] transition-all duration-300 ${
            showErrorModal ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-[340px] rounded-[30px] bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.15)] transition-all duration-300 ${
              showErrorModal
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-4 scale-95 opacity-0"
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500"></div>
              </div>

              <div className="flex-1">
                <h2 className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#16253B]">
                  Registrasi gagal
                </h2>

                <p className="mt-1 text-sm leading-6 text-[#5B6573]">
                  {error}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {success && (
        <div
          className={`fixed inset-0 z-[999] flex items-center justify-center bg-[#16253B]/20 px-6 backdrop-blur-sm transition-all duration-300 ${
            showSuccessModal
              ? "opacity-100"
              : "pointer-events-none opacity-0"
          }`}
        >
          <div
            className={`relative w-full max-w-[380px] overflow-hidden rounded-[34px] border border-white/70 bg-white/90 p-7 shadow-[0_35px_100px_rgba(15,23,42,0.18)] backdrop-blur-2xl transition-all duration-300 ${
              showSuccessModal
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-5 scale-95 opacity-0"
            }`}
          >
            {/* glow */}
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-100 blur-3xl"></div>

            <div className="relative flex flex-col items-center text-center">
              {/* icon */}
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-emerald-400 to-emerald-500 shadow-lg shadow-emerald-500/20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>

              {/* text */}
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-[-0.03em] text-[#16253B]">
                Account Created
              </h2>

              <p className="mt-2 max-w-[260px] text-sm leading-6 text-[#5B6573]">
                Your account has been successfully created. Redirecting to login page...
              </p>

              {/* loading */}
              <div className="mt-6 flex items-center gap-2">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500"></span>
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400 [animation-delay:200ms]"></span>
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-300 [animation-delay:400ms]"></span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Register