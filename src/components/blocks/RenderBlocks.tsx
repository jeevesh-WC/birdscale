import React from 'react'
import * as S from './server'
import { SiteSelector, ProductTabs, TabbedPaths } from './client'
import { BeforeAfter } from './BeforeAfter'
import * as O from './overview'
import * as F from './feature'
import * as U from './utility'
import { PostList, RichTextBlock } from './posts'
import './blocks.css'

const map: Record<string, React.ComponentType<{ b: any }>> = {
  hero: S.Hero,
  processSteps: S.ProcessSteps,
  twoPanels: S.TwoPanels,
  resultsRow: S.ResultsRow,
  altitudeScale: S.AltitudeScale,
  siteSelector: SiteSelector,
  productTabs: ProductTabs,
  caseBand: S.CaseBand,
  tabbedPaths: TabbedPaths,
  statementBand: S.StatementBand,
  resourceCards: S.ResourceCards,
  beforeAfter: BeforeAfter,
  faq: S.Faq,
  ctaBand: S.CtaBand,

  // overview template
  splitHero: O.SplitHero,
  processArticles: O.ProcessArticles,
  comparisonTable: O.ComparisonTable,
  moduleGrid: O.ModuleGrid,
  figureGrid: O.FigureGrid,
  statsRow: O.StatsRow,
  crossSell: O.CrossSell,

  // feature page template
  annotatedVisual: F.AnnotatedVisual,
  stepperList: F.StepperList,
  cycleStrip: F.CycleStrip,
  stateCards: F.StateCards,
  outputsBento: F.OutputsBento,
  twoColumnLists: F.TwoColumnLists,

  // utility
  pricingCards: U.PricingCards,
  pricingEstimator: U.PricingEstimator,
  contactForm: U.ContactForm,
  postList: PostList as any,
  richText: RichTextBlock,
}

export function RenderBlocks({ layout }: { layout?: any[] }) {
  if (!layout?.length) return null
  return (
    <>
      {layout.map((block, i) => {
        const C = map[block.blockType]
        if (!C) {
          if (process.env.NODE_ENV === 'development') {
            return <pre key={i} style={{ padding: 20, color: '#e8343a' }}>No component for block: {block.blockType}</pre>
          }
          return null
        }
        return <C key={block.id ?? i} b={block} />
      })}
    </>
  )
}
