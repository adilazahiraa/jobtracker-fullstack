import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import DashboardLayout from "../components/DashboardLayout"

function EditMoodReflection() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [applications, setApplications] = useState([])

  const [formData, setFormData] = useState({
    mood: "",
    energyLevel: "",
    reflection: "",
    whatILearned: "",
    nextImprovement: "",
    jobApplicationId: "",
  })

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [reflectionResponse, applicationsResponse] = await Promise.all([
        fetch(`http://localhost:5295/api/moodreflections/${id}`),
        fetch("http://localhost:5295/api/jobapplications"),
      ])

      const reflectionData = await reflectionResponse.json()
      const applicationsData = await applicationsResponse.json()

      if (!reflectionResponse.ok) {
        setError("Mood reflection tidak ditemukan")
        return
      }

      if (!applicationsResponse.ok) {
        setError("Gagal mengambil data applications")
        return
      }

      setApplications(applicationsData)

      setFormData({
        mood: reflectionData.mood || "",
        energyLevel: reflectionData.energyLevel || "",
        reflection: reflectionData.reflection || "",
        whatILearned: reflectionData.whatILearned || "",
        nextImprovement: reflectionData.nextImprovement || "",
        jobApplicationId: reflectionData.jobApplicationId || "",
      })
    } catch (err) {
      setError("Server sedang bermasalah")
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setError("")
    setSuccess("")
    setIsSubmitting(true)

    try {
      const response = await fetch(
        `http://localhost:5295/api/moodreflections/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            mood: formData.mood || "Calm",
            energyLevel: formData.energyLevel || "Medium",
            reflection: formData.reflection || "-",
            whatILearned: formData.whatILearned || "-",
            nextImprovement: formData.nextImprovement || "-",
            jobApplicationId: formData.jobApplicationId
              ? Number(formData.jobApplicationId)
              : null,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || "Failed to update reflection")
        return
      }

      setSuccess("Mood reflection berhasil diperbarui")

      setTimeout(() => {
        navigate("/mood-reflection")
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
        <p className="text-sm text-[#5B6573]">
          Loading mood reflection...
        </p>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <header className="flex items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-[#5F7FA3]">
            Career Workspace
          </p>

          <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-5xl font-extrabold tracking-[-0.05em] text-[#16253B]">
            Edit Reflection.
          </h1>
        </div>

        <button
          onClick={() => navigate("/mood-reflection")}
          className="rounded-full bg-white/80 px-6 py-3 text-sm font-semibold text-[#35506F] shadow-lg transition hover:bg-white"
        >
          Back
        </button>
      </header>

      <div className="mt-10 grid gap-6 xl:grid-cols-[1fr_320px]">
        <section className="rounded-[40px] border border-white/70 bg-white/50 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
          <form onSubmit={handleSubmit}>
            <div className="grid gap-5 md:grid-cols-2">
              <Input
                label="Mood"
                name="mood"
                placeholder="Calm, Nervous, Excited..."
                value={formData.mood}
                onChange={handleChange}
              />

              <Input
                label="Energy Level"
                name="energyLevel"
                placeholder="Low, Medium, High..."
                value={formData.energyLevel}
                onChange={handleChange}
              />
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold text-[#16253B]">
                Related Application
              </label>

              <select
                name="jobApplicationId"
                value={formData.jobApplicationId || ""}
                onChange={handleChange}
                className="h-14 w-full rounded-[22px] border-none bg-white/80 px-5 text-sm font-medium text-[#16253B] outline-none"
              >
                <option value="">
                  General Reflection
                </option>

                {applications.map((app) => (
                  <option key={app.id} value={app.id}>
                    {app.company} — {app.position}
                  </option>
                ))}
              </select>
            </div>

            <TextArea
              label="Reflection"
              name="reflection"
              placeholder="How did you feel after applying or interviewing?"
              value={formData.reflection}
              onChange={handleChange}
            />

            <TextArea
              label="What I Learned"
              name="whatILearned"
              placeholder="What did you learn from this experience?"
              value={formData.whatILearned}
              onChange={handleChange}
            />

            <TextArea
              label="Next Improvement"
              name="nextImprovement"
              placeholder="What should you improve next time?"
              value={formData.nextImprovement}
              onChange={handleChange}
            />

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
              className="mt-8 h-14 w-full rounded-full bg-gradient-to-r from-[#16253B] to-[#5F7FA3] text-sm font-semibold text-white shadow-xl shadow-[#16253B]/10 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </section>

        <aside className="rounded-[40px] border border-white/70 bg-white/50 p-7 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
          <p className="text-sm font-semibold text-[#5F7FA3]">
            Reflection Guide
          </p>

          <h2 className="mt-3 font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-[-0.04em] text-[#16253B]">
            Update your growth note.
          </h2>

          <div className="mt-6 space-y-3">
            {[
              "What changed after this experience?",
              "Is your mood still the same?",
              "What did you handle better?",
              "What is your next small step?",
            ].map((item) => (
              <div key={item} className="rounded-[22px] bg-white/80 p-4">
                <p className="text-sm font-semibold leading-6 text-[#16253B]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </DashboardLayout>
  )
}

function Input({ label, name, value, onChange, placeholder }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#16253B]">
        {label}
      </label>

      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
        className="h-14 w-full rounded-[22px] border-none bg-white/80 px-5 text-sm font-medium text-[#16253B] outline-none"
      />
    </div>
  )
}

function TextArea({ label, name, value, onChange, placeholder }) {
  return (
    <div className="mt-5">
      <label className="mb-2 block text-sm font-semibold text-[#16253B]">
        {label}
      </label>

      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows="5"
        required
        className="w-full resize-none rounded-[26px] border-none bg-white/80 p-5 text-sm leading-7 text-[#16253B] outline-none"
      />
    </div>
  )
}

export default EditMoodReflection