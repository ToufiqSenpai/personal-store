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
import { faqTriggerMarker } from './-tokens.stylex'

export function SR12FAQ() {
  useEffect(() => {
    const agent = createAgent()
    return registerTools(agent, {
      allow: (step) => !step.confirm && step.component === 'accordion',
    })
  }, [])

  return (
    <Accordion
      multiple
      keepMounted
      hiddenUntilFound
      aria-label="FAQ SR12"
      {...stylex.props(styles.faqGrid)}
    >
      {faqs.map((faq) => (
        <AccordionItem key={faq.id} value={faq.id} {...stylex.props(styles.faqItem)}>
          <AccordionHeader {...stylex.props(styles.faqHeader)}>
            <AccordionTrigger {...stylex.props(styles.faqTrigger, faqTriggerMarker)}>
              <span {...stylex.props(styles.faqQuestion)}>{faq.question}</span>
              <span {...stylex.props(styles.faqIndicator)} aria-hidden="true">
                <svg {...stylex.props(styles.faqIcon)} viewBox="0 0 24 24" fill="none">
                  <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel {...stylex.props(styles.faqPanel)}>
            <div {...stylex.props(styles.faqAnswer)}>{faq.answer}</div>
          </AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
