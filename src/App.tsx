import { Suspense } from 'react'
import { Routes, Route, Outlet } from 'react-router-dom'
import { LazyMotion, MotionConfig } from 'motion/react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { MobileDock } from '@/components/layout/MobileDock'
import { ScrollManager } from '@/components/layout/ScrollManager'
import { BookingProvider } from '@/components/booking/BookingProvider'
import { features } from '@/config/features'
import { About, Contact, Doctors, NotFound, Specialities } from '@/route-modules'
import Home from '@/pages/home'

const motionFeatures = () => import('@/lib/motion-features').then((mod) => mod.default)

/** Site chrome (header, footer, mobile dock) around the inner pages. */
function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-[70vh]" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <MobileDock />
    </div>
  )
}

function App() {
  return (
    <LazyMotion features={motionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <BookingProvider>
          <ScrollManager />
          <Suspense fallback={<div className="min-h-screen" />}>
            <Routes>
              {/* Homepage — the finalised "Assurance" design, with its own header and footer */}
              <Route path="/" element={<Home />} />
              <Route element={<MainLayout />}>
                <Route path="/about" element={<About />} />
                {features.showDoctors && <Route path="/doctors" element={<Doctors />} />}
                <Route path="/specialities" element={<Specialities />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </BookingProvider>
      </MotionConfig>
    </LazyMotion>
  )
}

export default App
