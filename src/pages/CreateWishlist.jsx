import { useState } from "react"
import { useNavigate } from "react-router-dom"
import DashboardLayout from "../components/DashboardLayout"

function CreateWishlist() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    company: "",
    position: "",
    location: "",
    reason: "",
    priority: "Medium",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const priorities = ["Low", "Medium", "High", "Dream"]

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

    const storedUser = localStorage.getItem("user")
    const user = storedUser ? JSON.parse(storedUser) : null

    if (!user?.id) {
      setError("User tidak ditemukan. Silakan login ulang.")
      setIsSubmitting(false)
      return
    }

    if (!formData.company || !formData.position) {
      setError("Company dan position wajib diisi.")
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch("http://localhost:5295/api/wishlists", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company: formData.company,
          position: formData.position,
          location: formData.location || "-",
          reason: formData.reason || "-",
          priority: formData.priority,
          userId: user.id,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || "Failed to create wishlist")
        return
      }

      navigate("/wishlist")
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
              Dream Company Board
            </p>

            <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-5xl font-extrabold tracking-[-0.05em] text-[#16253B]">
              Add Wishlist.
            </h1>
          </div>

          <button
            onClick={() => navigate("/wishlist")}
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
                Company Details
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#5B6573]">
                Simpan perusahaan atau role yang pengen kamu apply nanti.
              </p>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <InputField
                label="Company"
                value={formData.company}
                onChange={(value) => updateField("company", value)}
                placeholder="Google Indonesia"
                required
              />

              <InputField
                label="Position"
                value={formData.position}
                onChange={(value) => updateField("position", value)}
                placeholder="Software Engineer"
                required
              />

              <InputField
                label="Location"
                value={formData.location}
                onChange={(value) => updateField("location", value)}
                placeholder="Jakarta / Remote"
              />

              <div>
                <p className="mb-3 text-sm font-semibold text-[#16253B]">
                  Priority
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {priorities.map((priority) => (
                    <button
                      key={priority}
                      type="button"
                      onClick={() => updateField("priority", priority)}
                      className={`rounded-[22px] px-5 py-3 text-sm font-semibold transition ${
                        formData.priority === priority
                          ? "bg-[#16253B] text-white shadow-lg shadow-[#16253B]/10"
                          : "bg-white/75 text-[#35506F] hover:bg-white"
                      }`}
                    >
                      {priority}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <TextAreaField
              label="Why this company?"
              value={formData.reason}
              onChange={(value) => updateField("reason", value)}
              placeholder="Contoh: Strong engineering culture, growth opportunity, atau role-nya cocok sama goals kamu."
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
              {isSubmitting ? "Saving Wishlist..." : "Save Wishlist"}
            </button>
          </form>

          <aside className="space-y-6">
            <div className="relative overflow-hidden rounded-[44px] bg-[#16253B] p-8 text-white shadow-[0_30px_90px_rgba(15,23,42,0.18)]">
              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#5F7FA3]/25 blur-3xl"></div>

              <div className="relative">
                <p className="text-sm font-semibold text-white/60">
                  Wishlist Mindset
                </p>

                <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-bold leading-tight tracking-[-0.04em]">
                  Keep your future options visible.
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/70">
                  Wishlist bantu kamu nyimpen target perusahaan tanpa harus
                  langsung apply saat itu juga.
                </p>
              </div>
            </div>

            <div className="rounded-[34px] border border-white/70 bg-white/50 p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
              <p className="text-sm font-semibold text-[#5F7FA3]">
                Priority Guide
              </p>

              <div className="mt-4 space-y-3">
                {[
                  "Dream: perusahaan impian banget",
                  "High: pengen apply dalam waktu dekat",
                  "Medium: menarik, tapi belum urgent",
                  "Low: sekadar disimpan dulu",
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

function InputField({ label, value, onChange, placeholder, required = false }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#16253B]">
        {label} {required && <span className="text-red-400">*</span>}
      </label>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-14 w-full rounded-[22px] border border-white/70 bg-white/80 px-5 text-sm font-medium text-[#16253B] outline-none placeholder:text-[#7B8794] focus:ring-4 focus:ring-[#5F7FA3]/20"
      />
    </div>
  )
}

function TextAreaField({ label, value, onChange, placeholder }) {
  return (
    <div className="mt-6">
      <label className="mb-2 block text-sm font-semibold text-[#16253B]">
        {label}
      </label>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows="5"
        className="w-full resize-none rounded-[26px] border border-white/70 bg-white/80 p-5 text-sm leading-7 text-[#16253B] outline-none placeholder:text-[#7B8794] focus:ring-4 focus:ring-[#5F7FA3]/20"
      />
    </div>
  )
}

export default CreateWishlist