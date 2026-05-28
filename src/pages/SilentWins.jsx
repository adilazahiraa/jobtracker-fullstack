import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { useNavigate } from "react-router-dom"
import DashboardLayout from "../components/DashboardLayout"

function SilentWins() {
  const navigate = useNavigate()

  const [wins, setWins] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    fetchWins()
  }, [])

  const fetchWins = async () => {
    try {
      const response = await fetch("http://localhost:5295/api/silentwins")
      const data = await response.json()

      if (!response.ok) {
        setError(data.message || "Failed to fetch silent wins")
        return
      }

      setWins(data)
    } catch (err) {
      setError("Server sedang bermasalah")
    } finally {
      setIsLoading(false)
    }
  }

  const openDeleteModal = (id) => {
    setSelectedId(id)
    setShowDeleteModal(true)

    setTimeout(() => {
      setIsDeleteModalVisible(true)
    }, 10)
  }

  const closeDeleteModal = () => {
    setIsDeleteModalVisible(false)

    setTimeout(() => {
      setShowDeleteModal(false)
      setSelectedId(null)
    }, 300)
  }

  const handleDelete = async () => {
    if (!selectedId) return

    setIsDeleting(true)

    try {
      const response = await fetch(
        `http://localhost:5295/api/silentwins/${selectedId}`,
        {
          method: "DELETE",
        }
      )

      if (!response.ok) {
        setError("Gagal menghapus data")
        setIsDeleting(false)
        return
      }

      setIsDeleteModalVisible(false)

      setTimeout(() => {
        setWins((prev) => prev.filter((item) => item.id !== selectedId))
        setShowDeleteModal(false)
        setSelectedId(null)
        setIsDeleting(false)
      }, 350)
    } catch (err) {
      setError("Server sedang bermasalah")
      setIsDeleting(false)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return "-"

    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <DashboardLayout>
      <header className="flex items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-[#5F7FA3]">
            Career Workspace
          </p>

          <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-5xl font-extrabold tracking-[-0.05em] text-[#16253B]">
            Silent Wins.
          </h1>
        </div>

        <button
          onClick={() => navigate("/create-silent-win")}
          className="rounded-full bg-[#16253B] px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-[#16253B]/10 transition hover:-translate-y-1"
        >
          + Add Win
        </button>
      </header>

      {error && (
        <div className="mt-6 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-500">
          {error}
        </div>
      )}

      {isLoading ? (
        <p className="mt-10 text-sm text-[#5B6573]">
          Loading silent wins...
        </p>
      ) : wins.length === 0 ? (
        <div className="mt-10 rounded-[36px] border border-white/70 bg-white/55 p-10 text-center shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
          <h2 className="font-['Plus_Jakarta_Sans'] text-3xl font-bold text-[#16253B]">
            No silent wins yet.
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#5B6573]">
            Simpan progress kecil yang sering terlupakan selama perjalanan karier
            kamu.
          </p>
        </div>
      ) : (
        <section className="mt-10 grid gap-6 md:grid-cols-2">
          {wins.map((win) => (
            <div
              key={win.id}
              className="group relative overflow-hidden rounded-[40px] border border-white/70 bg-white/45 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:bg-white/60"
            >
              <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#DCE7F2]/50 blur-3xl transition duration-500 group-hover:scale-125"></div>

              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-semibold text-[#5F7FA3]">
                    {formatDate(win.achievementDate)}
                  </p>

                  <div className="rounded-full bg-[#DCE7F2] px-3 py-1 text-xs font-semibold text-[#35506F]">
                    Small Progress
                  </div>
                </div>

                <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-bold leading-tight tracking-[-0.04em] text-[#16253B]">
                  {win.title}
                </h2>

                <div className="mt-6 rounded-[26px] bg-white/70 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#7B8794]">
                    Reflection
                  </p>

                  <p className="mt-3 text-sm leading-7 text-[#5B6573]">
                    {win.description || "-"}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3">
                  <button
                    onClick={() =>
                      navigate(`/edit-silent-win/${win.id}`)
                    }
                    className="flex-1 rounded-full bg-white/80 px-5 py-3 text-sm font-semibold text-[#35506F] shadow-sm transition hover:bg-white"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => openDeleteModal(win.id)}
                    className="flex-1 rounded-full bg-red-50 px-5 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-100"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {showDeleteModal &&
        createPortal(
          <div
            className={`fixed inset-0 z-[99999] flex items-center justify-center bg-[#16253B]/35 px-6 backdrop-blur-md transition-all duration-300 ${
              isDeleteModalVisible
                ? "opacity-100"
                : "pointer-events-none opacity-0"
            }`}
          >
            <div
              className={`w-full max-w-[360px] rounded-[28px] border border-white/70 bg-white/95 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.18)] transition-all duration-300 ${
                isDeleteModalVisible
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-4 scale-95 opacity-0"
              }`}
            >
              <p className="text-sm font-semibold text-red-500">
                Delete silent win
              </p>

              <h2 className="mt-2 font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-[-0.04em] text-[#16253B]">
                Are you sure?
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#5B6573]">
                This progress note will be permanently removed.
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={closeDeleteModal}
                  disabled={isDeleting}
                  className="flex-1 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#35506F] shadow-sm transition hover:bg-[#F8FAFC] disabled:opacity-60"
                >
                  Cancel
                </button>

                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="flex-1 rounded-full bg-red-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-500/20 transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </DashboardLayout>
  )
}

export default SilentWins