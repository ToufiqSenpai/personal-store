'use client'

import * as stylex from '@stylexjs/stylex'
import { createAgent, registerTools } from '@ui-sdk/react/agent'
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@ui-sdk/react/accordion'
import { useEffect } from 'react'
import { faqs } from './-content'
import { styles } from './-styles'

export function SR12FAQ() {
  useEffect(() => {
    const agent = createAgent()
    return registerTools(agent, {
      allow: (step) => !step.confirm && step.component === 'accordion',
    })
  }, [])

  return (
    <Accordion multiple keepMounted aria-label="FAQ SR12" {...stylex.props(styles.faqGrid)}>
      {faqs.map((faq) => (
        <AccordionItem key={faq.id} value={faq.id} {...stylex.props(styles.faqItem)}>
          <AccordionHeader {...stylex.props(styles.faqHeader)}>
            <AccordionTrigger {...stylex.props(styles.faqTrigger)}>
              {(state) => (
                <>
                  {faq.question}
                  <svg
                    {...stylex.props(styles.faqIcon, state.open && styles.faqIconOpen)}
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </>
              )}
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel {...stylex.props(styles.faqPanel)}>{faq.answer}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
