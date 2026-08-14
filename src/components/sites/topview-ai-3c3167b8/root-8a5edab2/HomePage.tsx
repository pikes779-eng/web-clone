"use client"

import { Nav } from "./Nav"
import { Banner } from "./Banner"
import { Hero } from "./Hero"
import { WhatAgentsCanDo } from "./WhatAgentsCanDo"
import { Teams } from "./Teams"
import { SixWays } from "./SixWays"
import { AgentSystem } from "./AgentSystem"
import { OneWorkspace } from "./OneWorkspace"
import { SpecializedTools } from "./SpecializedTools"
import { BroaderSurface } from "./BroaderSurface"
import { ProductionTeams } from "./ProductionTeams"
import { Testimonials } from "./Testimonials"
import { CtaSection } from "./CtaSection"
import { FaqSection } from "./FaqSection"

export function HomePage() {
  return (
    <div className="bg-black text-white min-h-screen font-[family-name:var(--font-outfit)]">
      <Banner />
      <Nav />
      <main>
        <Hero />
        <WhatAgentsCanDo />
        <Teams />
        <SixWays />
        <AgentSystem />
        <OneWorkspace />
        <SpecializedTools />
        <BroaderSurface />
        <ProductionTeams />
        <Testimonials />
        <CtaSection />
        <FaqSection />
      </main>
    </div>
  )
}
