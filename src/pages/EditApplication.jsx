import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import DashboardLayout from "../components/DashboardLayout"

function EditApplication() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [company, setCompany] = useState("")
  const [position, setPosition] = useState("")
  const [workLocation, setWorkLocation] = useState("")
  const [appliedDate, setAppliedDate] = useState("")
  const [interviewDate, setInterviewDate] = useState("")
  const [status, setStatus] = useState("Applied")
  const [applyVia, setApplyVia] = useState("LinkedIn")
  const [notes, setNotes] = useState("")

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    fetchApplication()
  }, [])

  const fetchApplication = async () => {
    try {
      const response = await fetch(
        `http://localhost:5295/api/jobapplications/${id}`
      )

      const data = await response.json()

      if (!response.ok) {
        setError("Application tidak ditemukan")
        return
      }

      setCompany(data.company || "")
      setPosition(data.position || "")
      setWorkLocation(data.workLocation || "")

      setAppliedDate(
        data.appliedDate
          ? data.appliedDate.split("T")[0]
          : ""
      )

      setInterviewDate(
        data.interviewDate
          ? new Date(data.interviewDate)
              .toISOString()
              .slice(0, 16)
          : ""
      )

      setStatus(data.status || "Applied")
      setApplyVia(data.applyVia || "Unknown")
      setNotes(data.notes || "")
    } catch (err) {
      setError("Server sedang bermasalah")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError("")
    setSuccess("")

    const storedUser = localStorage.getItem("user")
    const user = storedUser ? JSON.parse(storedUser) : null

    if (!user?.id) {
      setError("User tidak ditemukan")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(
        `http://localhost:5295/api/jobapplications/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            company,
            position,
            workLocation,
            appliedDate,
            interviewDate: interviewDate || null,
            status,
            applyVia,
            notes,
            userId: user.id,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || "Failed to update")
        return
      }

      setSuccess("Application updated successfully")

      setTimeout(() => {
        navigate("/applications")
      }, 1000)
    } catch (err) {
      setError("Server sedang bermasalah")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="mx-auto max-w-[760px]">
          <p className="text-sm text-[#5B6573]">
            Loading application...
          </p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="w-full max-w-[820px]">
        <header className="flex items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#5F7FA3]">
              Career Workspace
            </p>

            <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-5xl font-extrabold tracking-[-0.05em] text-[#16253B]">
              Edit Application.
            </h1>
          </div>

          <button
            onClick={() => navigate("/applications")}
            className="rounded-full bg-white/70 px-6 py-3 text-sm font-semibold text-[#35506F] shadow-lg transition hover:bg-white"
          >
            Back
          </button>
        </header>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-[38px] border border-white/70 bg-white/45 p-7 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <InputField
              label="Company"
              value={company}
              onChange={setCompany}
            />

            <InputField
              label="Position"
              value={position}
              onChange={setPosition}
            />

            <InputField
              label="Work Location"
              value={workLocation}
              onChange={setWorkLocation}
            />

            <InputField
              label="Applied Date"
              type="date"
              value={appliedDate}
              onChange={setAppliedDate}
            />

            <InputField
              label="Interview Date"
              type="datetime-local"
              value={interviewDate}
              onChange={setInterviewDate}
            />

            <div>
              <label className="mb-2 block text-xs font-semibold text-[#16253B]">
                Status
              </label>

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm text-[#16253B] outline-none transition focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Assessment">Assessment</option>
                <option value="Rejected">Rejected</option>
                <option value="Accepted">Accepted</option>
                <option value="No Response">No Response</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-[#16253B]">
                Apply Via
              </label>

              <select
                value={applyVia}
                onChange={(e) => setApplyVia(e.target.value)}
                className="w-full rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm text-[#16253B] outline-none transition focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
              >
                <option value="LinkedIn">LinkedIn</option>
                <option value="Glints">Glints</option>
                <option value="JobStreet">JobStreet</option>
                <option value="Email">Email</option>
                <option value="Ordal">Ordal</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-xs font-semibold text-[#16253B]">
                Notes
              </label>

              <textarea
                rows="5"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full resize-none rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm text-[#16253B] outline-none transition focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
              ></textarea>
            </div>
          </div>

          {error && (
            <div className="mt-6 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-500">
              {error}
            </div>
          )}

          {success && (
            <div className="mt-6 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-600">
              {success}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-7 w-full rounded-full bg-[#16253B] py-3 text-sm font-semibold text-white transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </DashboardLayout>
  )
}

function InputField({
  label,
  value,
  onChange,
  type = "text",
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-[#16253B]">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm text-[#16253B] outline-none transition focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
      />
    </div>
  )
}

export default EditApplication