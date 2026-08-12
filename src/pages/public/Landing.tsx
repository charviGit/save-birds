import { PublicLayout } from '@/layouts/PublicLayout'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Mission } from '@/components/sections/Mission'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { RescueInfo } from '@/components/sections/RescueInfo'
import { VolunteerCTA } from '@/components/sections/VolunteerCTA'
import { Contact } from '@/components/sections/Contact'

export default function Landing() {
  return (
    <PublicLayout>
      <Hero />
      <About />
      <Mission />
      <HowItWorks />
      <RescueInfo />
      <VolunteerCTA />
      <Contact />
    </PublicLayout>
  )
}
