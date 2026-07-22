import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import { AuthProvider } from '@/providers/AuthProvider'
import { AuthLayout } from '@/layouts/AuthLayout'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { Login } from '@/pages/auth/Login'
import { Register } from '@/pages/auth/Register'
import { Dashboard } from '@/pages/dashboard/Dashboard'
import { ClientList } from '@/pages/clients/ClientList'
import { ClientForm } from '@/pages/clients/ClientForm'
import { ClientDetail } from '@/pages/clients/ClientDetail'
import { WorkoutPlanList } from '@/pages/workouts/WorkoutPlanList'
import { WorkoutPlanForm } from '@/pages/workouts/WorkoutPlanForm'
import { WorkoutPlanDetail } from '@/pages/workouts/WorkoutPlanDetail'
import { ExerciseList } from '@/pages/exercises/ExerciseList'
import { ExerciseForm } from '@/pages/exercises/ExerciseForm'
import { ProgressTimeline } from '@/pages/progress/ProgressTimeline'
import { PaymentList } from '@/pages/billing/PaymentList'
import { Profile } from '@/pages/settings/Profile'
import { Chatbot } from '@/pages/chatbot/Chatbot'

function RootLayout() {
  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  )
}

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <AuthLayout />,
        children: [
          { path: 'login', element: <Login /> },
          { path: 'register', element: <Register /> },
        ],
      },
      {
        path: '/',
        element: <DashboardLayout />,
        children: [
          { path: 'dashboard', element: <Dashboard /> },
          { path: 'clients', element: <ClientList /> },
          { path: 'clients/new', element: <ClientForm /> },
          { path: 'clients/:id', element: <ClientDetail /> },
          { path: 'clients/:id/edit', element: <ClientForm /> },
          { path: 'workouts', element: <WorkoutPlanList /> },
          { path: 'workouts/new', element: <WorkoutPlanForm /> },
          { path: 'workouts/:id', element: <WorkoutPlanDetail /> },
          { path: 'workouts/:id/edit', element: <WorkoutPlanForm /> },
          { path: 'exercises', element: <ExerciseList /> },
          { path: 'exercises/new', element: <ExerciseForm /> },
          { path: 'exercises/:id/edit', element: <ExerciseForm /> },
          { path: 'progress', element: <ProgressTimeline /> },
          { path: 'billing', element: <PaymentList /> },
          { path: 'chatbot', element: <Chatbot /> },
          { path: 'settings', element: <Profile /> },
        ],
      },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
