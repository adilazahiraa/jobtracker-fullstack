import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { useNavigate } from "react-router-dom"
import DashboardLayout from "../components/DashboardLayout"

function InterviewPrep() {
  const navigate = useNavigate()

  const [prepList, setPrepList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    fetchInterviewPreps()
  }, [])

  const fetchInterviewPreps = async () => {
    try {
      const response = await fetch("http://localhost:5295/api/interviewpreps")
      const data = await response.json()

      if (!response.ok) {
        setError(data.message || "Failed to fetch interview prep")
        return
      }

      setPrepList(data)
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
        `http://localhost:5295/api/interviewpreps/${selectedId}`,
        {
          method: "DELETE",
        }
      )

      if (!response.ok) {
        setError("Gagal menghapus interview prep")
        setIsDeleting(false)
        return
      }

      setIsDeleteModalVisible(false)

      setTimeout(() => {
        setPrepList((prev) =>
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

  const formatDate = (date) => {
    if (!date) return "-"

    return new Date(date).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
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
            Interview Prep.
          </h1>
        </div>

        <button
          onClick={() => navigate("/create-interview-prep")}
          className="rounded-full bg-[#16253B] px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-[#16253B]/10 transition hover:-translate-y-1"
        >
          + Add Prep
        </button>
      </header>

      <section className="mt-10 rounded-[44px] border border-white/70 bg-white/45 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
        <div>
          <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#16253B]">
            Interview Notes
          </h2>

          <p className="mt-1 text-sm text-[#5B6573]">
            Prepare questions, short answers, study notes, and follow-up points
            for each application.
          </p>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-500">
            {error}
          </div>
        )}

        {isLoading ? (
          <p className="mt-6 text-sm text-[#5B6573]">
            Loading interview prep...
          </p>
        ) : prepList.length === 0 ? (
          <div className="mt-6 rounded-[32px] border border-white/70 bg-white/65 p-8 text-center">
            <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#16253B]">
              No interview prep yet.
            </h3>

            <p className="mt-2 text-sm text-[#5B6573]">
              Add your first prep note when you get an interview.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-6">
            {prepList.map((item) => {
              const application = item.jobApplication

              return (
                <div
                  key={item.id}
                  className="rounded-[36px] border border-white/70 bg-white/65 p-6 transition hover:-translate-y-1 hover:bg-white"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#5F7FA3]">
                        {formatDate(application?.interviewDate)}
                      </p>

                      <h2 className="mt-2 font-['Plus_Jakarta_Sans'] text-3xl font-bold text-[#16253B]">
                        {application?.company || "Unknown Company"}
                      </h2>

                      <p className="mt-1 text-sm text-[#5B6573]">
                        {application?.position || "Unknown Position"}
                      </p>
                    </div>

                    <span className="rounded-full bg-[#DCE7F2] px-4 py-2 text-xs font-semibold text-[#35506F]">
                      Interview Prep
                    </span>
                  </div>

                  <div className="mt-7 grid gap-4 lg:grid-cols-2">
                    <PrepBox label="Questions" value={item.questions} />
                    <PrepBox label="Short Answer" value={item.shortAnswer} />
                    <PrepBox label="Things to Study" value={item.thingsToStudy} />

                    <div className="rounded-[26px] bg-[#16253B] p-5 text-white">
                      <p className="text-xs font-semibold uppercase tracking-wide text-white/60">
                        Follow Up
                      </p>

                      <p className="mt-2 text-sm leading-6 text-white/80">
                        {item.followUp || "-"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <button
                      onClick={() => navigate(`/edit-interview-prep/${item.id}`)}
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
                Delete interview prep
              </p>

              <h2 className="mt-2 font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-[-0.04em] text-[#16253B]">
                Are you sure?
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#5B6573]">
                This prep note will be permanently removed from your tracker.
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

function PrepBox({ label, value }) {
  return (
    <div className="rounded-[26px] bg-white/70 p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-[#7B8794]">
        {label}
      </p>

      <p className="mt-2 text-sm leading-6 text-[#16253B]">
        {value || "-"}
      </p>
    </div>
  )
}

export default InterviewPrep