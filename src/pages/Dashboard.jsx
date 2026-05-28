import { useEffect, useState } from "react"
import DashboardLayout from "../components/DashboardLayout"
import { useNavigate } from "react-router-dom"

function Dashboard() {
  const [fullName, setFullName] = useState("User")
  const [applications, setApplications] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const storedUser = localStorage.getItem("user")

    if (storedUser) {
      const user = JSON.parse(storedUser)

      setFullName(user.fullName || "User")
    }

    fetchApplications()
  }, [])

  const fetchApplications = async () => {
    try {
      const response = await fetch(
        "http://localhost:5295/api/jobapplications"
      )

      const data = await response.json()

      if (!response.ok) {
        console.log("Failed to fetch applications")
        return
      }

      setApplications(data)
    } catch (error) {
      console.log("Server error:", error)
    } finally {
      setIsLoading(false)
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

  const hour = new Date().getHours()

  let greeting = "Good Evening"

  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning"
  } else if (hour >= 12 && hour < 17) {
    greeting = "Good Afternoon"
  } else if (hour >= 17 && hour < 21) {
    greeting = "Good Evening"
  } else {
    greeting = "Good Night"
  }

  const interviewCount = applications.filter(
    (app) => app.status?.toLowerCase() === "interview"
  ).length

  const nextInterview = applications.find(
    (app) => app.interviewDate
  )

  const summaryCards = [
    {
      value: applications.length,
      label: "Applications",
    },
    {
      value: interviewCount,
      label: "Interviews",
    },
    {
      value: "0",
      label: "Wishlist",
    },
    {
      value: "0",
      label: "Silent Wins",
    },
  ]

  return (
    <DashboardLayout>
      <header className="flex items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-[#5F7FA3]">
            Career Workspace
          </p>

          <h1 className="mt-2 font-['Plus_Jakarta_Sans'] text-5xl font-extrabold tracking-[-0.05em] text-[#16253B]">
            {greeting}, {fullName.split(" ")[0]}.
          </h1>
        </div>

        <button
          onClick={() => navigate("/create-application")}
          className="rounded-full bg-[#16253B] px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-[#16253B]/10 transition hover:-translate-y-1"
        >
          + Add Application
        </button>
      </header>

      <section className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className="rounded-[30px] border border-white/70 bg-white/45 p-6 shadow-[0_20px_55px_rgba(15,23,42,0.07)] backdrop-blur-2xl transition hover:-translate-y-1 hover:bg-white/60"
          >
            <p className="font-['Plus_Jakarta_Sans'] text-4xl font-extrabold tracking-[-0.05em]">
              {card.value}
            </p>

            <p className="mt-2 text-sm font-medium text-[#5B6573]">
              {card.label}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.85fr]">
        <div className="relative overflow-hidden rounded-[44px] bg-[#16253B] p-10 text-white shadow-[0_30px_90px_rgba(15,23,42,0.18)]">
          <div className="absolute right-[-100px] top-[-100px] h-72 w-72 rounded-full bg-[#5F7FA3]/25 blur-3xl"></div>

          <div className="relative">
            <p className="text-sm font-medium text-white/60">
              Today’s Career Focus
            </p>

            <h2 className="mt-5 max-w-2xl font-['Plus_Jakarta_Sans'] text-5xl font-extrabold leading-[1.05] tracking-[-0.055em]">
              Prepare your story, not just your resume.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
              Review your applications, interview notes, and reflection before your next opportunity.
            </p>
          </div>
        </div>

        <div className="rounded-[44px] border border-white/70 bg-white/45 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
          <p className="text-sm font-semibold text-[#5F7FA3]">
            Next Interview
          </p>

          {nextInterview ? (
            <>
              <h2 className="mt-4 font-['Plus_Jakarta_Sans'] text-3xl font-bold leading-tight">
                {nextInterview.company}
              </h2>

              <p className="mt-2 text-sm text-[#5B6573]">
                {nextInterview.position}
              </p>

              <div className="mt-8 rounded-[28px] bg-white/65 p-5">
                <p className="text-sm font-semibold">
                  {formatInterviewDate(nextInterview.interviewDate)}
                </p>

                <p className="mt-1 text-sm text-[#5B6573]">
                  {nextInterview.workLocation}
                </p>

                <p className="mt-3 text-xs font-semibold text-[#5F7FA3]">
                  Applied via {nextInterview.applyVia}
                </p>
              </div>
            </>
          ) : (
            <div className="mt-8 rounded-[28px] bg-white/65 p-5">
              <p className="text-sm font-semibold">
                No interview yet
              </p>

              <p className="mt-1 text-sm text-[#5B6573]">
                Add your interview date when you get one.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="mt-6 rounded-[44px] border border-white/70 bg-white/45 p-8 shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
        <div>
          <h2 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold">
            Current Applications
          </h2>

          <p className="mt-1 text-sm text-[#5B6573]">
            Details stay visible, but the layout stays calm.
          </p>
        </div>

        {isLoading ? (
          <p className="mt-6 text-sm text-[#5B6573]">
            Loading applications...
          </p>
        ) : applications.length === 0 ? (
          <div className="mt-6 rounded-[32px] border border-white/70 bg-white/65 p-8 text-center">
            <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold">
              No applications yet.
            </h3>

            <p className="mt-2 text-sm text-[#5B6573]">
              Start tracking your first opportunity.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 xl:grid-cols-2">
            {applications.map((app) => (
              <div
                key={app.id}
                className="rounded-[32px] border border-white/70 bg-white/65 p-6 transition hover:-translate-y-1 hover:bg-white"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-['Plus_Jakarta_Sans'] text-2xl font-bold">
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
                  <Info
                    label="Interview"
                    value={formatInterviewDate(app.interviewDate)}
                  />

                  <Info
                    label="Applied"
                    value={formatDate(app.appliedDate)}
                  />

                  <Info
                    label="Via"
                    value={app.applyVia || "Unknown"}
                  />

                  <Info
                    label="Location"
                    value={app.workLocation || "-"}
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
              </div>
            ))}
          </div>
        )}
      </section>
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

export default Dashboard