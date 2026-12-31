import projects from './projects.json';
export { projects };

export const services = [
  {
    id: 'web',
    slug: 'web-development',
    number: '01',
    title: 'Website development',
    seoTitle: 'Website Development in Hyderabad, Sindh',
    seoDescription: 'Business website development in Hyderabad, Sindh. We plan responsive company websites, service pages and web apps around your users and goals.',
    short: 'Business websites and web apps designed around your customers and goals.',
    tags: ['Business websites', 'Web applications', 'E-commerce'],
    detail: 'We provide website development for businesses that need a clear, useful way to explain their services and help customers take the next step. From a responsive company website to a custom web application, we plan the pages, content and features around your audience and day-to-day needs.',
    outcomes: ['Company and service website development', 'Responsive layouts for phones, tablets and desktop', 'Web applications, dashboards and client portals', 'E-commerce, booking and inquiry workflows', 'Content structure and navigation planning', 'Connections to suitable business tools'],
    contentSections: [
      {
        eyebrow: 'BUSINESS WEBSITE DESIGN & DEVELOPMENT',
        title: 'Give visitors a clear path from first visit to inquiry.',
        paragraphs: [
          'A useful business website answers the questions customers bring: what you offer, who it is for, how your process works and how to get in touch. We organize service pages and navigation so people can find relevant information without working through a generic list of claims.',
          'For companies looking for a website development company in Hyderabad, Sindh, we begin with the audience, content and goals. The build is planned to work across common screen sizes and to support the actions that matter to your business, such as a contact request, booking inquiry or product discovery.'
        ],
        items: ['Service and location information organized by visitor need', 'Responsive website design and accessible page structure', 'Contact, quote, booking and lead inquiry flows', 'Clear content handoff and update requirements']
      },
      {
        eyebrow: 'WEB APPLICATIONS & INTEGRATIONS',
        title: 'Choose a website, web app or connected workflow that fits.',
        paragraphs: [
          'When a standard website is not enough, a custom web application can support a portal, internal dashboard, online store or task-specific workflow. We first separate must-have features from later improvements so the first release has a defined purpose and manageable scope.',
          'Integrations depend on the other system’s API, account access and technical limits. We check those requirements early, then agree on what data should move, who can see it and how exceptions are handled before implementation.'
        ],
        items: ['Custom web application and portal requirements', 'E-commerce catalog and order-flow planning', 'Existing-system and API integration assessment', 'Testing, launch and post-launch handover planning']
      }
    ],
    faqs: [
      { q: 'What kinds of websites do you develop?', a: 'We plan and build business and service websites, web applications, portals, and online shopping or booking experiences. The right scope depends on your audience, content and required workflows.' },
      { q: 'Will my business website work on phones and tablets?', a: 'Responsive layouts are part of the development scope so visitors can use the site across common screen sizes. We agree on the key pages and interactions to check during review.' },
      { q: 'Can you improve or extend an existing website?', a: 'Yes. We can review the current website and discuss content updates, new features, performance work or a larger rebuild. The first step is understanding the current platform and access.' },
      { q: 'Can you add booking or quote-request forms?', a: 'We can scope inquiry forms and booking flows around the information your team needs. Any connection to a scheduling or customer-management tool depends on its available integration.' }
    ]
  },
  {
    id: 'apps',
    slug: 'app-development',
    number: '02',
    title: 'Mobile app development',
    seoTitle: 'Mobile App Development in Hyderabad, Sindh',
    seoDescription: 'Plan iOS and Android app development in Hyderabad, Sindh, for customer and team workflows, product features and API integrations.',
    short: 'Useful iOS and Android apps designed around how customers and teams work.',
    tags: ['iOS & Android', 'Product design', 'API integrations'],
    detail: 'Our mobile app development process starts with the people who will use the app and the tasks they need to complete. We help shape the product flows, features and integrations for customer-facing apps and internal team tools, then define a practical scope for iOS, Android or a cross-platform build.',
    outcomes: ['Customer-facing iOS and Android app planning', 'Internal team and field-work applications', 'User journeys, screens and interaction design', 'Account, notification and API integration planning', 'Core feature prioritization for an initial release', 'Testing and release-readiness planning'],
    contentSections: [
      {
        eyebrow: 'MOBILE PRODUCT PLANNING',
        title: 'Start with the user task, not a feature checklist.',
        paragraphs: [
          'Mobile apps work best when their purpose is specific: helping a customer complete a task, giving staff access to a work tool or supporting a product that people return to. We map the intended users, key journeys and information the app needs before choosing an implementation approach.',
          'For mobile app development in Hyderabad, Sindh and for remote clients, we discuss whether the product needs iOS, Android or a cross-platform approach. That decision depends on user needs, device capabilities, delivery priorities and the way the app will be maintained.'
        ],
        items: ['User roles and priority journeys', 'Feature scope for a first useful release', 'iOS, Android and cross-platform considerations', 'Screen and interaction requirements']
      },
      {
        eyebrow: 'APP INTEGRATIONS & DELIVERY',
        title: 'Plan how the app connects to your systems.',
        paragraphs: [
          'Many apps rely on accounts, business data, payments, notifications or an existing API. We identify those dependencies early and check what the providers support, what access is available and what should happen when a service is unavailable.',
          'The delivery plan can include review checkpoints, test scenarios and release requirements. Store accounts, third-party fees, ongoing operations and post-launch support are discussed as part of the project scope rather than assumed.'
        ],
        items: ['API and service integration assessment', 'Account, permissions and data-flow requirements', 'Test scenarios for core user journeys', 'Release and maintenance responsibilities']
      }
    ],
    faqs: [
      { q: 'Can you build an app for both iOS and Android?', a: 'We can discuss native or cross-platform development based on your users, required device features, delivery priorities and maintenance plan.' },
      { q: 'Can a mobile app connect with my existing software?', a: 'We can assess the integration if the existing service provides a suitable API or supported connection. Access, data rules and provider limitations are checked during scoping.' },
      { q: 'What should I prepare before a mobile app project?', a: 'A useful starting point is a description of the users, their main tasks, the features they need and any systems the app must connect to. Existing sketches or examples can also help explain the intended flow.' },
      { q: 'Do you publish the app to the app stores?', a: 'Store submission requirements and account ownership are agreed during planning. The project scope should identify who supplies the developer accounts, store assets and approvals.' }
    ]
  },
  {
    id: 'pos',
    slug: 'pos-custom-software',
    number: '03',
    title: 'POS & custom software',
    seoTitle: 'POS & Custom Software in Hyderabad, Sindh',
    seoDescription: 'Custom POS software development in Hyderabad, Sindh, for checkout, inventory and business workflows. Plan a system around your operations.',
    short: 'Bring sales, stock and day-to-day operations into one reliable system.',
    tags: ['Point of sale', 'Inventory', 'Custom platforms'],
    detail: 'We plan POS and custom business software around the way your team handles sales, stock and daily operations. If off-the-shelf tools do not match the workflow, we map the gaps and define a tailored system, integration or phased improvement before development begins.',
    outcomes: ['Point-of-sale and checkout workflow planning', 'Product, stock and inventory management', 'User roles and multi-location operations', 'Sales reports and operational dashboards', 'POS and ecommerce integration assessment', 'Data migration and rollout planning'],
    contentSections: [
      {
        eyebrow: 'CUSTOM POS SOFTWARE',
        title: 'Connect checkout, stock and daily operations.',
        paragraphs: [
          'A POS system has to reflect how products are sold, stock is updated and staff complete a transaction. We define those rules with your team first, including product details, discounts, returns, user permissions and the reports people rely on.',
          'For custom POS software in Pakistan, requirements can differ between a retailer, pharmacy or multi-branch business. We do not assume one workflow fits every store; the proposed features depend on your products, locations, devices and existing systems.'
        ],
        items: ['Checkout steps and transaction rules', 'Product, barcode and inventory requirements', 'Staff access, roles and branch-level needs', 'Reports, stock movement and reconciliation']
      },
      {
        eyebrow: 'CUSTOM BUSINESS SOFTWARE',
        title: 'Shape the system around the work your team actually does.',
        paragraphs: [
          'A custom software project can address a gap across sales, inventory, customer records or internal reporting. We compare the current process with the desired outcome, then decide which parts should be built, connected to an existing tool or kept manual.',
          'Integration and migration plans depend on the source system, available data and access. Before proposing a rollout, we clarify how existing records will be handled, how staff will be trained and how the team can validate the new process.'
        ],
        items: ['Workflow and system-gap assessment', 'Integration options for existing business tools', 'Data import, validation and rollout questions', 'Phased delivery and staff handover planning']
      }
    ],
    faqs: [
      { q: 'Can a custom POS system support multiple branches?', a: 'Multi-branch support can be included when it is part of the agreed requirements. We first define how products, stock, users, pricing and reporting should work across locations.' },
      { q: 'Can POS software connect with inventory management?', a: 'Sales and inventory workflows can be designed together. The exact rules depend on your products, locations, existing records and operating process.' },
      { q: 'Can you build POS software for a pharmacy or retailer?', a: 'We can discuss a POS workflow for a pharmacy or retail business and map the required checkout, product and stock features. The detailed scope depends on the way your business operates.' },
      { q: 'Can custom POS software connect to an existing accounting or ecommerce tool?', a: 'We can assess a connection when the other system provides a suitable API or integration. Data fields, permissions and provider limitations need to be reviewed before confirming the scope.' }
    ]
  },
  {
    id: 'ai',
    slug: 'ai-solutions',
    number: '04',
    title: 'AI solutions',
    seoTitle: 'Business AI Solutions in Hyderabad, Sindh',
    seoDescription: 'Explore practical business AI development in Hyderabad, Sindh, including knowledge assistants, AI features and workflow integrations.',
    short: 'Add useful AI capabilities to your product or business workflow.',
    tags: ['AI product features', 'LLM integrations', 'Knowledge assistants'],
    detail: 'We assess whether AI is a suitable way to improve a real business task, then plan the data, model integration and user experience around that task. Projects can include AI features in an existing product, a knowledge assistant or an AI-supported workflow with clear human review.',
    outcomes: ['AI feature and use-case assessment', 'Language model and API integration planning', 'Knowledge assistants using approved information', 'Document and text-processing workflows', 'Human review, permissions and fallback design', 'Testing for useful and misleading responses'],
    contentSections: [
      {
        eyebrow: 'PRACTICAL AI FOR BUSINESS',
        title: 'Choose an AI use case with a clear job to do.',
        paragraphs: [
          'Business AI solutions are most useful when they address a defined task, such as finding information in approved documents, assisting with repetitive text work or adding a language-model feature to an existing application. We start by checking the user, the source information and the cost of an incorrect result.',
          'For AI development in Hyderabad, Sindh or for remote teams, the project scope should describe what the AI feature can and cannot do. We identify where a standard rule-based workflow is more appropriate and where an AI component may be worth testing.'
        ],
        items: ['Use-case and data-source review', 'Knowledge assistant and search requirements', 'LLM or third-party API integration assessment', 'Human confirmation for higher-impact actions']
      },
      {
        eyebrow: 'AI SAFETY & INTEGRATION',
        title: 'Design for uncertainty, privacy and human oversight.',
        paragraphs: [
          'AI systems can produce incomplete or incorrect responses. We plan how the feature should handle missing information, when it should ask for human review and what fallback should appear when confidence is not sufficient.',
          'Data access, retention, privacy requirements and provider terms need review before a system is connected. Testing should cover realistic examples and failure cases, not only successful demonstrations.'
        ],
        items: ['Access controls for connected information', 'Fallbacks for uncertain or unsupported requests', 'Human review and escalation paths', 'Evaluation scenarios and ongoing ownership']
      }
    ],
    faqs: [
      { q: 'What kinds of AI features can you build?', a: 'Possible projects include document or text assistance, knowledge-based helpers and AI features inside a business application. We first check whether AI is suitable for the task and available data.' },
      { q: 'Can an AI assistant answer from approved company information?', a: 'A knowledge assistant can be designed around a defined source of company information, with access rules and a clear fallback when the answer is not available. The exact behavior depends on the data and retrieval approach.' },
      { q: 'Will an AI feature always give the correct answer?', a: 'No AI system can guarantee a correct answer every time. The design should account for uncertainty, testing, human review and the impact of a wrong answer.' },
      { q: 'Can AI be added to an existing website or application?', a: 'We can assess the current product, available APIs and data access, then discuss an integration if it fits the use case and privacy requirements.' }
    ]
  },
  {
    id: 'automation',
    slug: 'business-automation',
    number: '05',
    title: 'Business automation',
    seoTitle: 'Business Automation in Hyderabad, Sindh',
    seoDescription: 'Workflow automation in Hyderabad, Sindh: connect business tools, route tasks and reduce repetitive admin with processes built for your operations.',
    short: 'Connect tools and automate repeatable steps across your daily operations.',
    tags: ['Workflow automation', 'System integrations', 'Task routing'],
    detail: 'Our business process automation work starts by mapping how information and tasks move through your team. We identify suitable repeatable steps, check available app integrations and plan routing, notifications or approvals without hiding the exceptions that still need a person.',
    outcomes: ['Business process and workflow mapping', 'App, API and system integration assessment', 'Task routing and status notifications', 'Approval steps and manual handoffs', 'Exception and failure handling requirements', 'Monitoring and ownership planning'],
    contentSections: [
      {
        eyebrow: 'WORKFLOW AUTOMATION SERVICES',
        title: 'Automate repeatable steps without losing visibility.',
        paragraphs: [
          'Workflow automation can help move information between tools, assign a task when a request arrives or send a notification when a status changes. We begin with the current process and the people responsible for it, then define the trigger, required data, decision rules and expected result.',
          'Businesses looking for automation services in Hyderabad, Pakistan can bring one specific process to start. We look for repeated manual entry or handoffs, but also document exceptions and approval points so the automated flow remains understandable to the team.'
        ],
        items: ['Process mapping from trigger to completion', 'Data transfer and record-update workflows', 'Task assignment, alerts and status changes', 'Human approvals and exception paths']
      },
      {
        eyebrow: 'INTEGRATIONS & RELIABLE OPERATIONS',
        title: 'Check the tools, access and failure paths before building.',
        paragraphs: [
          'Automation depends on the capabilities of the systems being connected. We check whether a supported integration or API exists, what account permissions are available and how data should be validated before an action is taken.',
          'A dependable workflow also needs a plan for unavailable services, duplicate requests and failed steps. We agree on which events should be logged, who receives an alert and how staff can pause or complete a process manually.'
        ],
        items: ['Supported app integrations and API access', 'Input validation and duplicate handling', 'Failure alerts, retries and manual recovery', 'Workflow ownership and review checkpoints']
      }
    ],
    faqs: [
      { q: 'What business tasks can be automated?', a: 'Common candidates include repeated data transfer, notifications, task assignment and routine status updates. We map the process first and check which exceptions need a manual step.' },
      { q: 'Can you connect the tools our business already uses?', a: 'We can assess a connection where the tools provide a suitable integration or API. The available options depend on the systems, account access and data requirements.' },
      { q: 'Does workflow automation remove the need for staff review?', a: 'Not always. Workflows can include approval steps and human checks, especially where mistakes have a meaningful impact or the process has exceptions.' },
      { q: 'How do you handle a failed automation?', a: 'Failure handling is part of the workflow scope. We discuss which errors should be retried, logged or sent to a person, and how the team can complete the task manually if needed.' }
    ]
  },
  {
    id: 'n8n',
    slug: 'n8n-automation',
    number: '06',
    title: 'n8n workflow automation',
    seoTitle: 'n8n Workflow Automation Services',
    seoDescription: 'Plan n8n workflow automation to connect supported apps and APIs, route business data and reduce repetitive tasks. Scope integrations and review steps around your process.',
    short: 'Connect supported apps and automate multi-step workflows with n8n.',
    tags: ['n8n workflows', 'App integrations', 'Approvals and alerts'],
    detail: 'We map your existing process, then scope n8n workflows to connect supported apps and APIs, move data between steps and route tasks or notifications. Each workflow is designed around the required access, exceptions and review points.',
    outcomes: ['Workflow mapping and n8n implementation', 'Connections to supported apps and APIs', 'Data mapping, conditions and task routing', 'Notifications, approval steps and failure handling', 'Deployment requirements and access planning', 'Workflow monitoring and ownership handover'],
    contentSections: [
      {
        eyebrow: 'N8N WORKFLOW AUTOMATION',
        title: 'Connect your business tools around a real process.',
        paragraphs: [
          'n8n workflow automation can link supported applications and APIs so information moves through a defined sequence of steps. We help map the trigger, required data, conditions and outcome before proposing how an n8n workflow should fit into your existing operations.',
          'A practical n8n automation project may include lead routing, notifications, record updates or an approval handoff. The exact workflow depends on the apps involved, their integration options and the permissions your team can provide.'
        ],
        items: ['n8n workflow design for a defined business task', 'Supported app and API connection assessment', 'Conditional routing and data mapping', 'Approvals, alerts and manual handoffs']
      },
      {
        eyebrow: 'N8N SETUP & MAINTENANCE PLANNING',
        title: 'Make the workflow understandable and supportable.',
        paragraphs: [
          'Before implementation, we clarify deployment expectations, credentials, data handling and who will own the workflow after launch. Self-hosted or managed deployment needs are evaluated against your environment and operational responsibilities rather than assumed.',
          'We also plan for failed connections, incomplete data and duplicate events. The handover can document workflow steps, expected alerts and recovery actions so the team knows when to investigate or pause an automation.'
        ],
        items: ['Hosting and environment requirements review', 'Credential and least-access considerations', 'Failure alerts, retries and recovery steps', 'Documentation and workflow ownership handover']
      }
    ],
    faqs: [
      { q: 'What can n8n workflow automation do?', a: 'n8n can connect supported apps and APIs to move data and automate multi-step tasks. We first check whether the required integrations and process rules are suitable.' },
      { q: 'Can you connect n8n to the tools we already use?', a: 'We can assess the available n8n integration, API access and account permissions for your tools. The exact connections depend on those systems and your requirements.' },
      { q: 'Do you set up self-hosted n8n?', a: 'We can discuss deployment requirements as part of scoping. The hosting environment, access, security responsibilities and ongoing ownership must be agreed before implementation.' },
      { q: 'Can n8n automate every exception in our process?', a: 'No workflow should assume every case is predictable. We identify important exceptions and agree on appropriate alerts, retries, review steps or manual handoffs.' },
      { q: 'How is an n8n workflow maintained after launch?', a: 'Before handover, we agree who owns the workflow, which credentials and systems it depends on, how failures are surfaced and what documentation or ongoing support is included.' }
    ]
  },
];

export const team = [
  {
    name: 'Aliyan',
    slug: 'aaliyan',
    focus: 'CEO & Founder',
    position: 'CEO & Founder',
    role: 'Backend Developer',
    qualification: 'Software Engineer',
    description: 'CEO & Founder at Symmetric Code, focused on backend development and building reliable foundations for business software.',
    seoTitle: 'Aaliyan — CEO & Founder',
  },
  { name: 'Tayyab', slug: 'tayyab', focus: 'Software Designer', position: 'Software Designer', role: 'UI / UX Designer', qualification: 'Software Engineer' },
  { name: 'Ahmed', slug: 'ahmed', focus: 'AI Engineer', position: 'AI Engineer', role: 'n8n Automation', qualification: 'Software Engineer' },
  { name: 'Saim', slug: 'saim', focus: 'Software Quality Assurance', position: 'Software Quality Assurance', role: 'Tester, Bug Hunter', qualification: 'Software Engineer' },
  { name: 'Ruhail', slug: 'ruhail', focus: 'Digital Marketer', position: 'Digital Marketer', role: 'SEO, AEO, GEO', qualification: 'Diploma in Digital Marketing' },
];

export const faqs = [
  { q: 'What does Symmetric Code build?', a: 'We work on business websites, web applications, mobile apps, POS systems, custom software, AI features and workflow automation.' },
  { q: 'Which businesses do you work with?', a: 'We work with clinics, real estate teams, construction businesses, home service providers, restaurants, professional service firms, retailers and other growing companies. We are based in Hyderabad, Sindh and discuss projects with local and international clients, including U.S. businesses.' },
  { q: 'How does a project begin?', a: 'We start with a conversation about your goals, users, requirements and timeline. After that, we can outline a proposed scope and next steps.' },
  { q: 'How do I discuss a project?', a: 'Send a consultation request through the contact page or email contact@symmetriccode.tech. The team can arrange a call to discuss your project.' },
  { q: 'How large is the team?', a: 'Symmetric Code is a five-person software team and is open to discussing projects with businesses internationally.' },
];
