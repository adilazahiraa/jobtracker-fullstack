import { Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"

import Landing from "./pages/Landing"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Greeting from "./pages/Greeting"

import Dashboard from "./pages/Dashboard"
import Applications from "./pages/Applications"
import InterviewPrep from "./pages/InterviewPrep"
import MoodReflection from "./pages/MoodReflection"
import Wishlist from "./pages/Wishlist"
import SilentWins from "./pages/SilentWins"

import CreateApplication from "./pages/CreateApplication"
import EditApplication from "./pages/EditApplication"

import CreateInterviewPrep from "./pages/CreateInterviewPrep"
import EditInterviewPrep from "./pages/EditInterviewPrep"

import CreateMoodReflection from "./pages/CreateMoodReflection"
import EditMoodReflection from "./pages/EditMoodReflection"

import CreateWishlist from "./pages/CreateWishlist"
import EditWishlist from "./pages/EditWishlist"

import CreateSilentWin from "./pages/CreateSilentWin"
import EditSilentWin from "./pages/EditSilentWin"

import ProtectedRoute from "./components/ProtectedRoute"
import PublicRoute from "./components/PublicRoute"
import PageTransition from "./components/PageTransition"

function App() {
  const location = useLocation()

  return (
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>

        {/* PUBLIC */}
        <Route
          path="/"
          element={
            <PublicRoute>
              <PageTransition>
                <Landing />
              </PageTransition>
            </PublicRoute>
          }
        />

        <Route
          path="/login"
          element={
            <PublicRoute>
              <PageTransition>
                <Login />
              </PageTransition>
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <PageTransition>
                <Register />
              </PageTransition>
            </PublicRoute>
          }
        />

        {/* GREETING */}
        <Route
          path="/greeting"
          element={
            <ProtectedRoute>
              <PageTransition>
                <Greeting />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <PageTransition>
                <Dashboard />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        {/* APPLICATIONS */}
        <Route
          path="/applications"
          element={
            <ProtectedRoute>
              <PageTransition>
                <Applications />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-application"
          element={
            <ProtectedRoute>
              <PageTransition>
                <CreateApplication />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-application/:id"
          element={
            <ProtectedRoute>
              <PageTransition>
                <EditApplication />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        {/* INTERVIEW PREP */}
        <Route
          path="/interview-prep"
          element={
            <ProtectedRoute>
              <PageTransition>
                <InterviewPrep />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-interview-prep"
          element={
            <ProtectedRoute>
              <PageTransition>
                <CreateInterviewPrep />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-interview-prep/:id"
          element={
            <ProtectedRoute>
              <PageTransition>
                <EditInterviewPrep />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        {/* MOOD */}
        <Route
          path="/mood-reflection"
          element={
            <ProtectedRoute>
              <PageTransition>
                <MoodReflection />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-mood-reflection"
          element={
            <ProtectedRoute>
              <PageTransition>
                <CreateMoodReflection />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-mood-reflection/:id"
          element={
            <ProtectedRoute>
              <PageTransition>
                <EditMoodReflection />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        {/* WISHLIST */}
        <Route
          path="/wishlist"
          element={
            <ProtectedRoute>
              <PageTransition>
                <Wishlist />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-wishlist"
          element={
            <ProtectedRoute>
              <PageTransition>
                <CreateWishlist />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-wishlist/:id"
          element={
            <ProtectedRoute>
              <PageTransition>
                <EditWishlist />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        {/* SILENT WINS */}
        <Route
          path="/silent-wins"
          element={
            <ProtectedRoute>
              <PageTransition>
                <SilentWins />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-silent-win"
          element={
            <ProtectedRoute>
              <PageTransition>
                <CreateSilentWin />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-silent-win/:id"
          element={
            <ProtectedRoute>
              <PageTransition>
                <EditSilentWin />
              </PageTransition>
            </ProtectedRoute>
          }
        />

      </Routes>
    </AnimatePresence>
  )
}

export default App