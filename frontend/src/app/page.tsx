import { Hero } from '@/components/home/Hero'
import { ProblemStatement } from '@/components/home/ProblemStatement'
import { Approach } from '@/components/home/Approach'
import { ArchitectureDiagram } from '@/components/home/ArchitectureDiagram'
import { Roadmap } from '@/components/home/Roadmap'
import { RisksEthics } from '@/components/home/RisksEthics'

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemStatement />
      <Approach />
      <ArchitectureDiagram />
      <Roadmap />
      <RisksEthics />
    </>
  )
}
