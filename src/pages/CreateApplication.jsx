import { useState } from "react"
import { useNavigate } from "react-router-dom"
import DashboardLayout from "../components/DashboardLayout"

function CreateApplication() {
  const navigate = useNavigate()

  const [company, setCompany] = useState("")
  const [position, setPosition] = useState("")
  const [workLocation, setWorkLocation] = useState("")
  const [appliedDate, setAppliedDate] = useState("")
  const [interviewDate, setInterviewDate] = useState("")
  const [status, setStatus] = useState("Applied")
  const [applyVia, setApplyVia] = useState("LinkedIn")
  const [notes, setNotes] = useState("")

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError("")
    setSuccess("")

    if (!company || !position || !status) {
      setError("Company, position, dan status wajib diisi")
      return
    }

    const storedUser = localStorage.getItem("user")
    const user = storedUser ? JSON.parse(storedUser) : null

    if (!user?.id) {
      setError("User tidak ditemukan. Silakan login ulang.")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("http://localhost:5295/api/jobapplications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company,
          position,
          workLocation: workLocation || "-",
          appliedDate: appliedDate
            ? new Date(appliedDate).toISOString()
            : new Date().toISOString(),
          interviewDate: interviewDate
            ? new Date(interviewDate).toISOString()
            : null,
          status,
          applyVia: applyVia || "Unknown",
          notes: notes || "-",
          userId: user.id,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || "Failed to create application")
        return
      }

      setSuccess("Application berhasil ditambahkan")

      setTimeout(() => {
        navigate("/applications")
      }, 1000)
    } catch (err) {
      setError("Server sedang bermasalah")
    } finally {
      setIsSubmitting(false)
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
            Add Application.
          </h1>
        </div>

        <button
          onClick={() => navigate("/dashboard")}
          className="rounded-full bg-white/70 px-6 py-3 text-sm font-semibold text-[#35506F] shadow-lg shadow-[#16253B]/5 transition hover:-translate-y-1 hover:bg-white"
        >
          Back to Dashboard
        </button>
      </header>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <form
          onSubmit={handleSubmit}
          className="rounded-[44px] border border-white/70 bg-white/45 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl"
        >
          <div>
            <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#16253B]">
              Application Details
            </h2>

            <p className="mt-1 text-sm text-[#5B6573]">
              Isi yang penting dulu. Detail lain bisa pakai default biar tetap
              ringan.
            </p>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <InputField
              label="Company"
              value={company}
              onChange={setCompany}
              placeholder="MRT Jakarta"
              required
            />

            <InputField
              label="Position"
              value={position}
              onChange={setPosition}
              placeholder="Software Engineer"
              required
            />

            <InputField
              label="Work Location"
              value={workLocation}
              onChange={setWorkLocation}
              placeholder="Jakarta Pusat / Remote"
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
                <option value="Company Website">Company Website</option>
                <option value="Unknown">Unknown</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-xs font-semibold text-[#16253B]">
                Notes
              </label>

              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Prepare backend explanation, company research, or anything you want to remember."
                rows="5"
                className="w-full resize-none rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm text-[#16253B] outline-none transition placeholder:text-[#7B8794] focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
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
            className="mt-7 w-full rounded-full bg-gradient-to-r from-[#16253B] via-[#35506F] to-[#5F7FA3] py-3 text-sm font-semibold text-white shadow-xl shadow-[#16253B]/10 transition duration-300 hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Saving Application..." : "Save Application"}
          </button>
        </form>

        <aside className="space-y-6">
          <div className="relative overflow-hidden rounded-[44px] bg-[#16253B] p-8 text-white shadow-[0_30px_90px_rgba(15,23,42,0.18)]">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#5F7FA3]/25 blur-3xl"></div>

            <div className="relative">
              <p className="text-sm font-semibold text-white/60">
                Quick Add Mindset
              </p>

              <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-bold leading-tight tracking-[-0.04em]">
                Isi seadanya dulu, rapihin nanti.
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/70">
                Yang penting opportunity-nya masuk dulu ke tracker. Detail bisa
                ditambah setelah kamu punya waktu.
              </p>
            </div>
          </div>

          <div className="rounded-[34px] border border-white/70 bg-white/45 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
            <p className="text-sm font-semibold text-[#5F7FA3]">
              Required Fields
            </p>

            <div className="mt-4 space-y-3">
              {["Company", "Position", "Status"].map((item) => (
                <div
                  key={item}
                  className="rounded-[22px] bg-white/65 px-4 py-3 text-sm font-semibold text-[#16253B]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </DashboardLayout>
  )
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-[#16253B]">
        {label} {required && <span className="text-red-400">*</span>}
      </label>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm text-[#16253B] outline-none transition placeholder:text-[#7B8794] focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
      />
    </div>
  )
}

export default CreateApplication