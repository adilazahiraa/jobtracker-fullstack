import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { useNavigate } from "react-router-dom"
import DashboardLayout from "../components/DashboardLayout"

function Applications() {
  const navigate = useNavigate()

  const [applications, setApplications] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState("All")
  const [error, setError] = useState("")
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    fetchApplications()
  }, [])

  const fetchApplications = async () => {
    try {
      const response = await fetch("http://localhost:5295/api/jobapplications")
      const data = await response.json()

      if (!response.ok) {
        setError(data.message || "Failed to fetch applications")
        return
      }

      setApplications(data)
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
    }, 250)
  }

  const handleDelete = async () => {
    if (!selectedId) return

    setIsDeleting(true)

    try {
      const response = await fetch(
        `http://localhost:5295/api/jobapplications/${selectedId}`,
        {
          method: "DELETE",
        }
      )

      if (!response.ok) {
        setError("Gagal menghapus application")
        setIsDeleting(false)
        return
      }

      // 1. Modal mulai fade out dulu
      setIsDeleteModalVisible(false)

      // 2. Setelah modal selesai hilang, baru hapus card + unmount modal
      setTimeout(() => {
        setApplications((prev) =>
          prev.filter((app) => app.id !== selectedId)
        )

        setShowDeleteModal(false)
        setSelectedId(null)
        setIsDeleting(false)
      }, 350)
    } catch (err) {
      setError("Server sedang bermasalah")
      setIsDeleting(false)
    }
  }

  const formatDate = (date) => {
    if (!date) return "-"

    return new Date(date).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  }

  const formatInterviewDate = (date) => {
    if (!date) return "-"

    return new Date(date).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const filters = ["All", "Interview", "Assessment", "Applied", "No Response"]

  const filteredApplications =
    activeFilter === "All"
      ? applications
      : applications.filter((app) => app.status === activeFilter)

  return (
    <DashboardLayout>
      <header className="flex items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-[#5F7FA3]">
            Career Workspace
          </p>

          <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-5xl font-extrabold tracking-[-0.05em]">
            Applications.
          </h1>
        </div>

        <button
          onClick={() => navigate("/create-application")}
          className="rounded-full bg-[#16253B] px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-[#16253B]/10 transition hover:-translate-y-1"
        >
          + Add Application
        </button>
      </header>

      <section className="mt-10 rounded-[44px] border border-white/70 bg-white/45 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold">
              All Applications
            </h2>

            <p className="mt-1 text-sm text-[#5B6573]">
              Semua detail lamaran langsung kelihatan tanpa buka halaman detail.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeFilter === filter
                    ? "bg-[#16253B] text-white shadow-lg shadow-[#16253B]/10"
                    : "bg-white/70 text-[#35506F] hover:bg-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-500">
            {error}
          </div>
        )}

        {isLoading ? (
          <p className="mt-6 text-sm text-[#5B6573]">
            Loading applications...
          </p>
        ) : filteredApplications.length === 0 ? (
          <div className="mt-6 rounded-[32px] border border-white/70 bg-white/65 p-8 text-center">
            <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#16253B]">
              No applications found.
            </h3>

            <p className="mt-2 text-sm text-[#5B6573]">
              Tambahkan application baru atau ganti filter.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 xl:grid-cols-2">
            {filteredApplications.map((app) => (
              <div
                key={app.id}
                className="rounded-[32px] border border-white/70 bg-white/65 p-6 transition hover:-translate-y-1 hover:bg-white"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#16253B]">
                      {app.company}
                    </h3>

                    <p className="mt-1 text-sm text-[#5B6573]">
                      {app.position}
                    </p>
                  </div>

                  <span className="rounded-full bg-[#DCE7F2] px-3 py-1 text-xs font-semibold text-[#35506F]">
                    {app.status}
                  </span>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <Info label="Location" value={app.workLocation || "-"} />
                  <Info label="Apply Via" value={app.applyVia || "Unknown"} />
                  <Info
                    label="Applied Date"
                    value={formatDate(app.appliedDate)}
                  />
                  <Info
                    label="Interview Date"
                    value={formatInterviewDate(app.interviewDate)}
                  />
                </div>

                <div className="mt-4 rounded-[24px] bg-[#16253B] p-5 text-white">
                  <p className="text-xs font-semibold text-white/60">
                    Notes
                  </p>

                  <p className="mt-2 text-sm leading-6 text-white/80">
                    {app.notes || "No notes yet."}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <button
                    onClick={() => navigate(`/edit-application/${app.id}`)}
                    className="rounded-full bg-white/80 px-5 py-2.5 text-xs font-semibold text-[#35506F] transition hover:bg-white"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => openDeleteModal(app.id)}
                    className="rounded-full bg-red-50 px-5 py-2.5 text-xs font-semibold text-red-500 transition hover:bg-red-100"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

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
                Delete application
              </p>

              <h2 className="mt-2 font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-[-0.04em] text-[#16253B]">
                Are you sure?
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#5B6573]">
                This application will be removed from your tracker.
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

function Info({ label, value }) {
  return (
    <div className="rounded-[22px] bg-white/70 p-4">
      <p className="text-xs font-semibold text-[#7B8794]">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold text-[#16253B]">
        {value}
      </p>
    </div>
  )
}

export default Applications