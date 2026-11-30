import { createFileRoute } from '@tanstack/react-router'
import { Outlet } from '@tanstack/react-router'
import Sidebar from '@/components/Sidebar'
// import MobileNavigation from '@/components/MobileNavigation'
import Header from '#/components/Header'

export const Route = createFileRoute('/_root')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className="flex h-screen">
      <Sidebar /> 
      <section className="flex h-full flex-1 flex-col">
        {/*<MobileNavigation />*/}
        <Header />
        <div className="main-content">
          <Outlet />
        </div>
      </section>
    </main>
  )
}
