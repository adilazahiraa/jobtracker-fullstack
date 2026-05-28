import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import DashboardLayout from "../components/DashboardLayout"

function CreateInterviewPrep() {
  const navigate = useNavigate()

  const [applications, setApplications] = useState([])
  const [jobApplicationId, setJobApplicationId] = useState("")

  const [questions, setQuestions] = useState("")
  const [shortAnswer, setShortAnswer] = useState("")
  const [thingsToStudy, setThingsToStudy] = useState("")
  const [followUp, setFollowUp] = useState("")

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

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

      if (data.length > 0) {
        setJobApplicationId(data[0].id)
      }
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

    if (!jobApplicationId) {
      setError("Pilih application dulu")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("http://localhost:5295/api/interviewpreps", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          questions: questions || "-",
          shortAnswer: shortAnswer || "-",
          thingsToStudy: thingsToStudy || "-",
          followUp: followUp || "-",
          jobApplicationId: Number(jobApplicationId),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || "Failed to create interview prep")
        return
      }

      setSuccess("Interview prep berhasil ditambahkan")

      setTimeout(() => {
        navigate("/interview-prep")
      }, 1000)
    } catch (err) {
      setError("Server sedang bermasalah")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="w-full max-w-[900px]">
        <header className="flex items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#5F7FA3]">
              Career Workspace
            </p>

            <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-5xl font-extrabold tracking-[-0.05em] text-[#16253B]">
              Add Interview Prep.
            </h1>
          </div>

          <button
            onClick={() => navigate("/interview-prep")}
            className="rounded-full bg-white/70 px-6 py-3 text-sm font-semibold text-[#35506F] shadow-lg shadow-[#16253B]/5 transition hover:-translate-y-1 hover:bg-white"
          >
            Back
          </button>
        </header>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-[44px] border border-white/70 bg-white/45 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl"
          >
            <div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#16253B]">
                Prep Details
              </h2>

              <p className="mt-1 text-sm text-[#5B6573]">
                Simpan pertanyaan, jawaban singkat, hal yang perlu dipelajari,
                dan follow-up untuk interview kamu.
              </p>
            </div>

            {isLoading ? (
              <p className="mt-7 text-sm text-[#5B6573]">
                Loading applications...
              </p>
            ) : applications.length === 0 ? (
              <div className="mt-7 rounded-[28px] bg-white/65 p-6 text-center">
                <h3 className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#16253B]">
                  Belum ada application.
                </h3>

                <p className="mt-2 text-sm text-[#5B6573]">
                  Tambahkan application dulu sebelum bikin interview prep.
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/create-application")}
                  className="mt-5 rounded-full bg-[#16253B] px-5 py-3 text-sm font-semibold text-white"
                >
                  Add Application
                </button>
              </div>
            ) : (
              <>
                <div className="mt-7">
                  <label className="mb-2 block text-xs font-semibold text-[#16253B]">
                    Application
                  </label>

                  <select
                    value={jobApplicationId}
                    onChange={(e) => setJobApplicationId(e.target.value)}
                    className="w-full rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm text-[#16253B] outline-none transition focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
                  >
                    {applications.map((app) => (
                      <option key={app.id} value={app.id}>
                        {app.company} — {app.position}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5 space-y-5">
                  <TextAreaField
                    label="Questions"
                    value={questions}
                    onChange={setQuestions}
                    placeholder="Contoh: Explain your ASP.NET backend flow."
                  />

                  <TextAreaField
                    label="Short Answer"
                    value={shortAnswer}
                    onChange={setShortAnswer}
                    placeholder="Tulis jawaban singkat yang bisa kamu latih."
                  />

                  <TextAreaField
                    label="Things To Study"
                    value={thingsToStudy}
                    onChange={setThingsToStudy}
                    placeholder="Contoh: CORS, authentication, database relationship."
                  />

                  <TextAreaField
                    label="Follow Up"
                    value={followUp}
                    onChange={setFollowUp}
                    placeholder="Contoh: Ask about team workflow and next hiring stage."
                  />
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
                  {isSubmitting ? "Saving Prep..." : "Save Interview Prep"}
                </button>
              </>
            )}
          </form>

          <aside className="space-y-6">
            <div className="relative overflow-hidden rounded-[44px] bg-[#16253B] p-8 text-white shadow-[0_30px_90px_rgba(15,23,42,0.18)]">
              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#5F7FA3]/25 blur-3xl"></div>

              <div className="relative">
                <p className="text-sm font-semibold text-white/60">
                  Interview Mindset
                </p>

                <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-bold leading-tight tracking-[-0.04em]">
                  Prepare your story before the technical details.
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/70">
                  Jawaban interview yang kuat biasanya punya alur: problem,
                  action, result, lalu technical explanation.
                </p>
              </div>
            </div>

            <div className="rounded-[34px] border border-white/70 bg-white/45 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
              <p className="text-sm font-semibold text-[#5F7FA3]">
                Prep Checklist
              </p>

              <div className="mt-4 space-y-3">
                {[
                  "Pertanyaan yang mungkin muncul",
                  "Jawaban singkat yang jelas",
                  "Hal teknis yang perlu direview",
                  "Pertanyaan follow-up untuk recruiter",
                ].map((item) => (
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
      </div>
    </DashboardLayout>
  )
}

function TextAreaField({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-[#16253B]">
        {label}
      </label>

      <textarea
        rows="4"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full resize-none rounded-2xl border border-white/70 bg-white/75 px-4 py-3 text-sm text-[#16253B] outline-none transition placeholder:text-[#7B8794] focus:border-[#5F7FA3] focus:ring-4 focus:ring-[#5F7FA3]/20"
      ></textarea>
    </div>
  )
}

export default CreateInterviewPrep