import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { useNavigate } from "react-router-dom"
import DashboardLayout from "../components/DashboardLayout"

function MoodReflection() {
  const navigate = useNavigate()

  const [reflections, setReflections] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    fetchReflections()
  }, [])

  const fetchReflections = async () => {
    try {
      const response = await fetch("http://localhost:5295/api/moodreflections")
      const data = await response.json()

      if (!response.ok) {
        setError(data.message || "Failed to fetch mood reflections")
        return
      }

      setReflections(data)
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
        `http://localhost:5295/api/moodreflections/${selectedId}`,
        {
          method: "DELETE",
        }
      )

      if (!response.ok) {
        setError("Gagal menghapus mood reflection")
        setIsDeleting(false)
        return
      }

      setIsDeleteModalVisible(false)

      setTimeout(() => {
        setReflections((prev) =>
          prev.filter((item) => item.id !== selectedId)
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

  return (
    <DashboardLayout>
      <header className="flex items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-[#5F7FA3]">
            Career Workspace
          </p>

          <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-5xl font-extrabold tracking-[-0.05em] text-[#16253B]">
            Mood Reflection.
          </h1>
        </div>

        <button
          onClick={() => navigate("/create-mood-reflection")}
          className="rounded-full bg-[#16253B] px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-[#16253B]/10 transition hover:-translate-y-1"
        >
          + Add Reflection
        </button>
      </header>

      <section className="mt-10 rounded-[44px] bg-[#16253B] p-10 text-white shadow-[0_30px_90px_rgba(15,23,42,0.18)]">
        <p className="text-sm font-medium text-white/60">
          Reflection Focus
        </p>

        <h2 className="mt-5 max-w-2xl font-['Plus_Jakarta_Sans'] text-5xl font-extrabold leading-[1.05] tracking-[-0.055em]">
          Track how the journey feels, not just the result.
        </h2>

        <div className="mt-8 flex flex-wrap gap-3">
          {["Calm", "Nervous", "Excited", "Drained", "Hopeful"].map((mood) => (
            <span
              key={mood}
              className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white/80"
            >
              {mood}
            </span>
          ))}
        </div>
      </section>

      {error && (
        <div className="mt-6 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-500">
          {error}
        </div>
      )}

      {isLoading ? (
        <p className="mt-6 text-sm text-[#5B6573]">
          Loading mood reflections...
        </p>
      ) : reflections.length === 0 ? (
        <div className="mt-6 rounded-[32px] border border-white/70 bg-white/65 p-8 text-center">
          <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#16253B]">
            No mood reflection yet.
          </h3>

          <p className="mt-2 text-sm text-[#5B6573]">
            Add your first reflection after applying or interviewing.
          </p>
        </div>
      ) : (
        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          {reflections.map((item) => {
            const application = item.jobApplication

            return (
              <div
                key={item.id}
                className="rounded-[44px] border border-white/70 bg-white/45 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl transition hover:-translate-y-1 hover:bg-white/55"
              >
                <p className="text-sm font-semibold text-[#5F7FA3]">
                  {application
                    ? `${application.company} — ${application.position}`
                    : "General Reflection"}
                </p>

                <h2 className="mt-3 font-['Plus_Jakarta_Sans'] text-3xl font-bold text-[#16253B]">
                  Feeling {(item.mood || "calm").toLowerCase()}.
                </h2>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <Info label="Mood" value={item.mood || "-"} />
                  <Info label="Energy" value={item.energyLevel || "-"} />
                </div>

                <TextBox label="Reflection" value={item.reflection} />

                <TextBox label="What did I learn?" value={item.whatILearned} />

                <div className="mt-4 rounded-[24px] bg-[#16253B] p-5 text-white">
                  <p className="text-xs font-semibold text-white/60">
                    Next Improvement
                  </p>

                  <p className="mt-2 text-sm leading-6 text-white/80">
                    {item.nextImprovement || "-"}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <button
                    onClick={() => navigate(`/edit-mood-reflection/${item.id}`)}
                    className="rounded-full bg-white/80 px-5 py-2.5 text-xs font-semibold text-[#35506F] transition hover:bg-white"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => openDeleteModal(item.id)}
                    className="rounded-full bg-red-50 px-5 py-2.5 text-xs font-semibold text-red-500 transition hover:bg-red-100"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )
          })}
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
                Delete mood reflection
              </p>

              <h2 className="mt-2 font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-[-0.04em] text-[#16253B]">
                Are you sure?
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#5B6573]">
                This reflection will be permanently removed from your tracker.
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
    <div className="rounded-[24px] bg-white/65 p-4">
      <p className="text-xs font-semibold text-[#7B8794]">
        {label}
      </p>

      <p className="mt-1 font-semibold text-[#16253B]">
        {value}
      </p>
    </div>
  )
}

function TextBox({ label, value }) {
  return (
    <div className="mt-4 rounded-[24px] bg-white/65 p-5">
      <p className="text-xs font-semibold text-[#7B8794]">
        {label}
      </p>

      <p className="mt-2 text-sm leading-6 text-[#5B6573]">
        {value || "-"}
      </p>
    </div>
  )
}

export default MoodReflection