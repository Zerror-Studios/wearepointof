import ContactSection from '@/components/connect/ContactSection'
import InstagramSection from '@/components/connect/InstagramSection'
import JoinTeam from '@/components/connect/JoinTeam'
import HeroSection from '@/components/about/HeroSection'
import React from 'react'
import AccordionSection from '@/components/connect/AccordionSection'
import { vacancies } from '@/helper/vacancies'
import HashScrollToId from "@/components/common/HashScrollToId"
import { getCaseStudies } from "@/sanity/lib/queries"

export const metadata = {
  title: "Connect",
  description: "Start a conversation with Point Of. Contact, vacancies, and updates.",
  keywords: ["Point Of", "Contact", "Connect", "Start a conversation", "Design studio", "Mumbai"],
  alternates: { canonical: "/connect" },
};



const Connect = async () => {
  const all = await getCaseStudies();
  const caseStudies = (all ?? []).slice(0, 5)
  return (
    <>
      <HashScrollToId />
      {/* Own wrapper: on portrait 13" tablets the hero is sticky, and must stop at the form */}
      <div>
      <HeroSection
        showClock={true}
        tabPortraitRaised
        title={
          <>
            We believe in the power of <br />
            digital, and we love partnering <br />
            with brands that feel the same.
          </>
        }
        btntitle={"CONNECT"}
        href="/connect#get-in-touch"
      />
      <ContactSection />
      </div>
      <JoinTeam />
      <AccordionSection data={vacancies} title="Current Vacancies" />
      <InstagramSection caseStudies={caseStudies} />
    </>
  )
}

export default Connect