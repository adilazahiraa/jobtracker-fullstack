import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { createPortal } from "react-dom"

function DashboardLayout({ children }) {
  const [fullName, setFullName] = useState("User")
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [isLogoutModalVisible, setIsLogoutModalVisible] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const storedUser = localStorage.getItem("user")

    if (storedUser) {
      const user = JSON.parse(storedUser)
      setFullName(user.fullName || user.name || "User")
    }
  }, [])

  const menus = [
    { label: "Home", path: "/dashboard" },
    { label: "Applications", path: "/applications" },
    { label: "Interview Prep", path: "/interview-prep" },
    { label: "Mood Reflection", path: "/mood-reflection" },
    { label: "Wishlist", path: "/wishlist" },
    { label: "Silent Wins", path: "/silent-wins" },
  ]

  const openLogoutModal = () => {
    setShowLogoutModal(true)

    setTimeout(() => {
      setIsLogoutModalVisible(true)
    }, 10)
  }

  const closeLogoutModal = () => {
    setIsLogoutModalVisible(false)

    setTimeout(() => {
      setShowLogoutModal(false)
    }, 300)
  }

  const handleLogout = () => {
    setIsLoggingOut(true)
    setIsLogoutModalVisible(false)

    setTimeout(() => {
      localStorage.removeItem("user")
      navigate("/")
    }, 350)
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F5F7FA] text-[#16253B]">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,#C7D8E8,transparent_30%),radial-gradient(circle_at_bottom_left,#D8C9BA,transparent_28%)]"></div>

      <div className="pointer-events-none fixed inset-0 opacity-[0.025] bg-[radial-gradient(#1B2C45_1px,transparent_1px)] bg-[size:34px_34px]"></div>

      <div className="pointer-events-none fixed top-[-180px] right-[-120px] h-[420px] w-[420px] rounded-full bg-[#AFC3D8]/35 blur-3xl"></div>

      <div className="pointer-events-none fixed bottom-[-180px] left-[-120px] h-[420px] w-[420px] rounded-full bg-[#D8C9BA]/35 blur-3xl"></div>

      {/* Layout */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl gap-6 px-8 py-8">
        {/* Sidebar */}
        <aside className="hidden w-[250px] shrink-0 lg:block">
          <div className="sticky top-8 flex min-h-[calc(100vh-64px)] flex-col rounded-[38px] border border-white/70 bg-white/45 p-5 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
            <div>
              <p className="text-sm font-semibold tracking-wide text-[#5F7FA3]">
                Career Journey OS
              </p>

              <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#16253B]">
                JobTracker
              </h1>
            </div>

            <nav className="mt-9 space-y-2">
              {menus.map((menu) => {
                const isActive = location.pathname === menu.path

                return (
                  <Link
                    key={menu.label}
                    to={menu.path}
                    className={`block rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-[#16253B] text-white shadow-lg shadow-[#16253B]/10"
                        : "text-[#5B6573] hover:bg-white/80 hover:text-[#16253B]"
                    }`}
                  >
                    {menu.label}
                  </Link>
                )
              })}
            </nav>

            <div className="my-8 h-px bg-gradient-to-r from-transparent via-[#D6DEE7] to-transparent"></div>

            {/* Focus Card */}
            <div className="relative overflow-hidden rounded-[30px] bg-[#16253B] p-5 text-white shadow-[0_20px_60px_rgba(15,23,42,0.14)]">
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#5F7FA3]/30 blur-2xl"></div>

              <div className="relative">
                <p className="text-sm font-semibold text-white/80">
                  Career Focus
                </p>

                <p className="mt-3 text-sm leading-6 text-white/65">
                  Track applications, interview prep, mood reflection,
                  wishlist, and wins.
                </p>
              </div>
            </div>

            {/* User */}
            <div className="mt-auto border-t border-[#D6DEE7] pt-5">
              <p className="text-sm font-semibold text-[#16253B]">
                {fullName}
              </p>

              <button
                onClick={openLogoutModal}
                className="mt-3 text-sm font-medium text-[#7B8794] transition hover:text-red-500"
              >
                Logout
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex min-w-0 flex-1 flex-col pb-8">
          {children}

          {/* Footer */}
          <div className="mt-10 flex items-center justify-between border-t border-white/60 pt-6 text-xs text-[#8A94A6]">
            <p>Keep growing quietly.</p>
            <p>Career Journey OS</p>
          </div>
        </main>
      </div>

      {/* Logout Modal */}
      {showLogoutModal &&
        createPortal(
          <div
            className={`fixed inset-0 z-[99999] flex items-center justify-center bg-[#16253B]/35 px-6 backdrop-blur-md transition-all duration-300 ${
              isLogoutModalVisible
                ? "opacity-100"
                : "pointer-events-none opacity-0"
            }`}
          >
            <div
              className={`w-full max-w-[380px] rounded-[30px] border border-white/70 bg-white/95 p-7 shadow-[0_24px_70px_rgba(15,23,42,0.18)] transition-all duration-300 ${
                isLogoutModalVisible
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-4 scale-95 opacity-0"
              }`}
            >
              <p className="text-sm font-semibold text-[#5F7FA3]">
                Logout confirmation
              </p>

              <h2 className="mt-2 font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-[-0.04em] text-[#16253B]">
                Are you sure?
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#5B6573]">
                You will be signed out from your current session.
              </p>

              <div className="mt-7 flex gap-3">
                <button
                  onClick={closeLogoutModal}
                  disabled={isLoggingOut}
                  className="flex-1 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#35506F] shadow-sm transition hover:bg-[#F8FAFC]"
                >
                  Cancel
                </button>

                <button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="flex-1 rounded-full bg-[#16253B] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#16253B]/20 transition hover:-translate-y-1"
                >
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}

export default DashboardLayout