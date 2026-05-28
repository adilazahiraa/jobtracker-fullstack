import { Link } from "react-router-dom"

function Landing() {
  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-[#F5F7FA] text-[#1F2937]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#C7D8E8,transparent_30%),radial-gradient(circle_at_bottom_left,#D8C9BA,transparent_28%)]"></div>
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#1B2C45_1px,transparent_1px)] bg-[size:34px_34px]"></div>

      <nav className="relative z-10 px-16 py-10">
        <h1 className="font-['Plus_Jakarta_Sans'] text-3xl font-bold tracking-tight text-[#16253B]">
          JobTracker
        </h1>
      </nav>

      <main className="relative z-10 flex flex-1 items-center justify-center px-6 -translate-y-10">
        <section className="max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/55 px-5 py-2 text-sm font-medium text-[#5F7FA3] shadow-sm backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#C9B8A6]"></span>
            Calm workspace for your career journey
          </div>

          <h1 className="bg-gradient-to-b from-[#142033] via-[#1B2C45] to-[#6D8195] bg-clip-text pb-3 font-['Plus_Jakarta_Sans'] text-5xl font-extrabold leading-[1.12] tracking-[-0.05em] text-transparent md:text-7xl">
            Track every opportunity with clarity and confidence.
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#5B6573] md:text-lg">
            Organize applications, interviews, notes, and progress in one elegant
            workspace designed to help you stay focused throughout your career journey.
          </p>

          <div className="mt-10">
            <Link
              to="/login"
              className="inline-flex rounded-full bg-gradient-to-r from-[#16253B] via-[#35506F] to-[#5F7FA3] px-10 py-4 text-base font-semibold text-white shadow-2xl shadow-[#16253B]/10 transition duration-300 hover:-translate-y-1 hover:scale-[1.02]"
            >
              Start Tracking Now
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Landing