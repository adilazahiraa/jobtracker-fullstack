import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import DashboardLayout from "../components/DashboardLayout"

function CreateMoodReflection() {
  const navigate = useNavigate()

  const [applications, setApplications] = useState([])
  const [formData, setFormData] = useState({
    mood: "Calm",
    energyLevel: "Medium",
    reflection: "",
    whatILearned: "",
    nextImprovement: "",
    jobApplicationId: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const moods = ["Calm", "Nervous", "Excited", "Drained", "Hopeful"]
  const energies = ["Low", "Medium", "High"]

  useEffect(() => {
    fetchApplications()
  }, [])

  const fetchApplications = async () => {
    try {
      const response = await fetch("http://localhost:5295/api/jobapplications")
      const data = await response.json()

      if (!response.ok) {
        setError("Failed to fetch applications")
        return
      }

      setApplications(data)
    } catch (err) {
      setError("Server sedang bermasalah")
    }
  }

  const updateField = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setIsSubmitting(true)

    try {
      const response = await fetch("http://localhost:5295/api/moodreflections", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          mood: formData.mood,
          energyLevel: formData.energyLevel,
          reflection: formData.reflection || "-",
          whatILearned: formData.whatILearned || "-",
          nextImprovement: formData.nextImprovement || "-",
          jobApplicationId: formData.jobApplicationId
            ? Number(formData.jobApplicationId)
            : null,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || "Failed to create reflection")
        return
      }

      navigate("/mood-reflection")
    } catch (err) {
      setError("Server sedang bermasalah")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="w-full max-w-[960px]">
        <header className="flex items-center justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-[#5F7FA3]">
              Career Journal
            </p>

            <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-5xl font-extrabold tracking-[-0.05em] text-[#16253B]">
              How did it feel?
            </h1>
          </div>

          <button
            onClick={() => navigate("/mood-reflection")}
            className="rounded-full bg-white/80 px-6 py-3 text-sm font-semibold text-[#35506F] shadow-lg transition hover:bg-white"
          >
            Back
          </button>
        </header>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            onSubmit={handleSubmit}
            className="rounded-[44px] border border-white/70 bg-white/50 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl"
          >
            <div>
              <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold text-[#16253B]">
                Today’s Reflection
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#5B6573]">
                Catat perasaanmu setelah apply, interview, atau proses cari
                kerja hari ini. Nggak harus panjang, yang penting jujur.
              </p>
            </div>

            <div className="mt-7">
              <label className="mb-2 block text-sm font-semibold text-[#16253B]">
                Related Application
              </label>

              <select
                value={formData.jobApplicationId}
                onChange={(e) =>
                  updateField("jobApplicationId", e.target.value)
                }
                className="h-14 w-full rounded-[22px] border border-white/70 bg-white/80 px-5 text-sm font-medium text-[#16253B] outline-none focus:ring-4 focus:ring-[#5F7FA3]/20"
              >
                <option value="">General Reflection</option>

                {applications.map((app) => (
                  <option key={app.id} value={app.id}>
                    {app.company} — {app.position}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-7">
              <p className="mb-3 text-sm font-semibold text-[#16253B]">
                Mood
              </p>

              <div className="flex flex-wrap gap-3">
                {moods.map((mood) => (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => updateField("mood", mood)}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                      formData.mood === mood
                        ? "bg-[#16253B] text-white shadow-lg shadow-[#16253B]/10"
                        : "bg-white/75 text-[#35506F] hover:bg-white"
                    }`}
                  >
                    {mood}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <p className="mb-3 text-sm font-semibold text-[#16253B]">
                Energy Level
              </p>

              <div className="grid grid-cols-3 gap-3">
                {energies.map((energy) => (
                  <button
                    key={energy}
                    type="button"
                    onClick={() => updateField("energyLevel", energy)}
                    className={`rounded-[22px] px-5 py-3 text-sm font-semibold transition ${
                      formData.energyLevel === energy
                        ? "bg-[#DCE7F2] text-[#16253B]"
                        : "bg-white/75 text-[#5B6573] hover:bg-white"
                    }`}
                  >
                    {energy}
                  </button>
                ))}
              </div>
            </div>

            <JournalArea
              label="What happened today?"
              placeholder="Contoh: Aku habis interview dan agak nervous pas jelasin project backend."
              value={formData.reflection}
              onChange={(value) => updateField("reflection", value)}
            />

            <JournalArea
              label="What did I learn?"
              placeholder="Contoh: Aku perlu latihan jelasin flow project dari problem dulu, baru teknis."
              value={formData.whatILearned}
              onChange={(value) => updateField("whatILearned", value)}
            />

            <JournalArea
              label="One small next step"
              placeholder="Contoh: Besok latihan mock interview 20 menit."
              value={formData.nextImprovement}
              onChange={(value) => updateField("nextImprovement", value)}
            />

            {error && (
              <div className="mt-6 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-500">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-8 h-14 w-full rounded-full bg-gradient-to-r from-[#16253B] via-[#35506F] to-[#5F7FA3] text-sm font-semibold text-white shadow-xl shadow-[#16253B]/10 transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Saving Reflection..." : "Save Reflection"}
            </button>
          </form>

          <aside className="space-y-6">
            <div className="relative overflow-hidden rounded-[44px] bg-[#16253B] p-8 text-white shadow-[0_30px_90px_rgba(15,23,42,0.18)]">
              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#5F7FA3]/25 blur-3xl"></div>

              <div className="relative">
                <p className="text-sm font-semibold text-white/60">
                  Gentle Reminder
                </p>

                <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-bold leading-tight tracking-[-0.04em]">
                  Your progress is not only the result.
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/70">
                  Berani apply, belajar dari interview, dan tetap lanjut
                  setelah rejection juga termasuk progress.
                </p>
              </div>
            </div>

            <div className="rounded-[34px] border border-white/70 bg-white/50 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
              <p className="text-sm font-semibold text-[#5F7FA3]">
                Journal Prompts
              </p>

              <div className="mt-4 space-y-3">
                {[
                  "Apa yang bikin aku bangga hari ini?",
                  "Bagian mana yang bikin aku gugup?",
                  "Apa satu hal yang bisa aku improve?",
                  "Apa yang sudah aku lakukan dengan baik?",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-[22px] bg-white/75 px-4 py-3 text-sm font-semibold leading-6 text-[#16253B]"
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

function JournalArea({ label, value, onChange, placeholder }) {
  return (
    <div className="mt-6">
      <label className="mb-2 block text-sm font-semibold text-[#16253B]">
        {label}
      </label>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows="4"
        className="w-full resize-none rounded-[26px] border border-white/70 bg-white/80 p-5 text-sm leading-7 text-[#16253B] outline-none placeholder:text-[#7B8794] focus:ring-4 focus:ring-[#5F7FA3]/20"
      />
    </div>
  )
}

export default CreateMoodReflection