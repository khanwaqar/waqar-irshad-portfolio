// Case studies distinguish completed scope from proposed measurement and next steps.
export const productCaseStudies = {
    'nestcraft-business-suite': {
        role: 'Founder & Technical Product Lead — independent product development',
        users: 'Small businesses with distinct workflows: wholesalers, retailers, restaurants and medical shops.',
        decisions: [
            'Separate industry-specific workflows into configurable variants while sharing core inventory and location foundations.',
            'Plan for both local installation and hosted SaaS; retain SQLite for local deployments and PostgreSQL for the SaaS direction.',
            'Sequence delivery around inventory and location foundations, then industry checkout and operational workflows.'
        ],
        delivered: 'Development has progressed through location-aware stock, retail checkout, restaurant tickets and medical batch/expiry workflows. The broader suite remains in active development.',
        next: 'Validate requirements with business operators and run end-to-end acceptance scenarios before expanding the SaaS rollout.',
        signals: ['Task completion in checkout and stock workflows', 'Accuracy of inventory reconciliation', 'Operator feedback and installation readiness']
    },
    'chatcraft-ai-whatsapp-assistant': {
        role: 'Founder & Technical Product Lead — Aabroo pilot',
        users: 'Small business owners handling recurring customer questions and WhatsApp enquiries.',
        decisions: [
            'Use the actual retail enquiry workflow as the pilot use case rather than a generic chatbot.',
            'Start with message intake, delivery tracking and reply drafts; keep human review before customer-facing automation.',
            'Evaluate catalogue and FAQ context, escalation requirements, model options and infrastructure constraints.'
        ],
        delivered: 'Staging supports inbound messages, delivery records and human-reviewed reply drafts. Autonomous customer replies are not enabled.',
        next: 'Review draft quality with the business owner, test escalation scenarios and define an approval policy before enabling automated replies.',
        signals: ['Draft acceptance rate', 'Time saved per enquiry', 'Escalation accuracy and incorrect reply rate']
    },
    'zimmo-real-estate-data-quality': {
        role: 'Senior Web Developer — commercial engineering through Zeropoint.HR',
        users: 'Internal teams responsible for the quality and reliability of a real estate data platform.',
        decisions: [
            'Translate operational data-quality needs into validation and monitoring workflows.',
            'Combine extraction, backend services and reporting so teams can identify problems and investigate failures.',
            'Contribute to maintainable data pipelines and tools within the existing platform rather than claiming ownership of the whole product.'
        ],
        delivered: 'Developed crawlers for five property portals, backend functionality and automated validation and monitoring tools; contributed to a wider platform with hundreds of crawlers and workflows.',
        next: 'Continue improving reliability and operational visibility through engineering and stakeholder collaboration.',
        signals: ['Data completeness and accuracy', 'Validation effort', 'Crawl failures and recovery time']
    },
    'tripverse-travel-planner': {
        role: 'Founder & Technical Product Lead — deployed MVP',
        users: 'Travelers planning trips who need reliable destination information, editable itineraries and practical budgets.',
        decisions: [
            'Reconsider the marketplace direction and focus on destination information and itinerary planning.',
            'Use a curated destination catalogue and allow users to edit plans and budget estimates.',
            'Make missing or unverified prices explicit; treat AI-assisted planning as optional guidance rather than a source of invented travel facts.'
        ],
        delivered: 'Deployed MVP with destination guides, editable plans and budget views. Content completeness and verification remain ongoing.',
        next: 'Expand verified city information and validate the planner with travelers before expanding marketplace capabilities.',
        signals: ['Itinerary creation and edit completion', 'Guide information completeness', 'User feedback on usefulness of budget estimates']
    }
};
