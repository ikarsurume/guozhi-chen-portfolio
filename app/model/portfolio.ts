export type ProjectCategory = "systems" | "data" | "web";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  label: string;
  summary: string;
  outcome: string;
  evidence: string;
  skills: string[];
  links?: { label: string; url: string }[];
};

export type Role = {
  period: string;
  company: string;
  title: string;
  summary: string;
  skills: string[];
};

export type Education = {
  period: string;
  institution: string;
  qualification: string;
  detail: string;
};

export type PortfolioData = {
  updatedAt: string;
  projects: Project[];
  roles: Role[];
  education: Education[];
};

export const portfolioData: PortfolioData = {
  updatedAt: "2026-12-30",
  projects: [
    {
      id: "personal-portfolio",
      title: "Personal portfolio website",
      category: "web",
      label: "React · TypeScript · Website maintenance",
      summary:
        "Maintain this live responsive portfolio with React and TypeScript. Visitors can filter projects and read details without reloading the page.",
      outcome:
        "The site uses an asynchronous JSON endpoint with a local data fallback, separates its model, view model and view, and includes page and link-preview metadata. It is published under a custom HTTPS domain.",
      evidence: "Independent project · Live website and public source",
      skills: ["React", "TypeScript", "Vinext", "Responsive design", "Metadata", "REST / JSON"],
      links: [
        { label: "Explore this website", url: "https://gchensam.com" },
        { label: "View source", url: "https://github.com/ikarsurume/guozhi-chen-portfolio" },
      ],
    },
    {
      id: "caring-caller-demo",
      title: "Caring Caller Demo PWA",
      category: "web",
      label: "React · TypeScript · PWA",
      summary:
        "Built a standalone no-login demonstration PWA with responsive role-based workflows, fictional browser-local data, and resettable state for safe public review.",
      outcome:
        "Separated demo behaviour behind a service boundary, corrected TypeScript build issues, added repeatable type-check and production-build verification, and published the result as a live static PWA.",
      evidence: "Independent project · Live demo and public source available",
      skills: ["React", "TypeScript", "PWA", "React Native Web", "Debugging", "Testing", "AsyncStorage"],
      links: [
        { label: "Open live demo", url: "https://caring-caller-demo.vercel.app" },
        { label: "View source", url: "https://github.com/ikarsurume/CCapp-demo" },
      ],
    },
    {
      id: "tripletalk",
      title: "TripleTalk multilingual learning prototype",
      category: "web",
      label: "Expo · React Native · TypeScript",
      summary:
        "Human-directed, AI-assisted development of a local-first learning prototype that links Chinese, Japanese and English expressions by concept and supports six learning directions.",
      outcome:
        "The prototype includes spaced review and local persistence. Product scope and acceptance were human-directed; the public repository documents regression tests, build checks and the current limitations. No live cloud synchronisation is claimed.",
      evidence: "Independent AI-assisted prototype · Public repository",
      skills: ["Expo", "React Native", "TypeScript", "Product design", "Local persistence", "Testing"],
      links: [
        { label: "View project and source", url: "https://github.com/ikarsurume/TripleTalk" },
      ],
    },
    {
      id: "iot-monitoring",
      title: "IoT environmental monitoring",
      category: "systems",
      label: "Raspberry Pi · REST · Data",
      summary:
        "Coursework explored a Raspberry Pi and Sense HAT workflow for environmental sensing and JSON data transmission over HTTP.",
      outcome:
        "In my individual coursework report, I analysed 11,651 environmental readings in R, plotted pressure data, compared floors and discussed unusual values.",
      evidence: "Unitec ISCG8052 · Coursework · Grade A-",
      skills: ["Raspberry Pi", "Sense HAT", "Python", "HTTP", "JSON", "REST", "NoSQL", "R"],
    },
    {
      id: "licence-plate",
      title: "Licence-plate detection and OCR",
      category: "data",
      label: "TensorFlow · Computer vision",
      summary:
        "Machine learning coursework materials covered object detection and optical character recognition with TensorFlow, SSD MobileNet and EasyOCR.",
      outcome:
        "The coursework demonstrates the stages of a detection pipeline. Individual model training and implementation are not claimed.",
      evidence: "Unitec ISCG8050 · Coursework context · Grade B+",
      skills: ["TensorFlow", "Python", "SSD MobileNet", "EasyOCR", "Jupyter", "Data preparation"],
    },
    {
      id: "congestion-iot",
      title: "Auckland congestion-pricing architecture",
      category: "systems",
      label: "IoT · Mobile networks · Cloud",
      summary:
        "Produced a cloud-based IoT infrastructure proposal using OBD-II/GPS data, cellular communications, regional traffic-control services, and encrypted vehicle-to-server data flows.",
      outcome:
        "Mapped devices, gateways, mobile connectivity, cloud processing, route selection, security boundaries, and adaptive pricing into an end-to-end system design.",
      evidence: "Unitec ISCG8052 · Internet of Things · Individual project",
      skills: ["IoT architecture", "GPS", "Cellular networks", "Cloud", "Security", "Systems analysis"],
    },
    {
      id: "cyber-risk",
      title: "Cyber-security threat analysis",
      category: "systems",
      label: "Risk · Vulnerability · Controls",
      summary:
        "Researched the NIST framework, ISO 27001 and the uses and limitations of defensive security tools in an individual coursework report.",
      outcome:
        "Documented security concepts and controls in an academic context; this was coursework, not enterprise security operations.",
      evidence: "Unitec ISCG8047 · Individual coursework · Grade B",
      skills: ["Threat analysis", "Vulnerability analysis", "Risk assessment", "Security controls"],
    },
    {
      id: "business-intelligence",
      title: "New Zealand vaccination intelligence",
      category: "data",
      label: "Tableau · Excel · R",
      summary:
        "Worked in a team to analyse New Zealand vaccination and case data using classification, regression, and time-series approaches.",
      outcome:
        "The team produced Tableau forecasts and district-level views alongside Excel and R analysis. My documented contribution includes communicating report progress; individual chart and tool ownership is not claimed.",
      evidence: "Unitec ISCG8043 · Team coursework · Grade B",
      skills: ["Tableau", "Excel", "R", "Time series", "Data visualisation", "Team delivery"],
    },
  ],
  roles: [
    {
      period: "Sep 2023 — Present",
      company: "Tokyo Food Company Limited",
      title: "Forklift Driver / Storeperson",
      summary:
        "Track inventory in Excel, check incoming goods, participate in stocktakes, record product details, and coordinate inbound and outbound work with colleagues in English and Japanese.",
      skills: ["Excel", "Inventory tracking", "Stocktakes", "Inbound checks", "Multilingual coordination"],
    },
    {
      period: "Oct 2022 — Aug 2023",
      company: "Greenstar Wholesale Holding Ltd",
      title: "Warehouse Assistant",
      summary:
        "Maintained stock records in Excel, supported sales enquiries and customer service, and helped investigate order and delivery discrepancies.",
      skills: ["Excel", "Inventory records", "Order support", "Customer service"],
    },
    {
      period: "Jan — Sep 2022",
      company: "LECHO International Limited",
      title: "IT Support Technician (part-time)",
      summary:
        "Configured and maintained customer-specific POS interfaces, investigated connectivity and printing issues, and explained technical issues to users.",
      skills: ["POS systems", "Technical support", "Troubleshooting", "User guidance"],
    },
    {
      period: "Jan — Dec 2020",
      company: "Atua Trading Limited",
      title: "Sales / Website Manager",
      summary:
        "Built and maintained the company website and handled customer sales enquiries.",
      skills: ["Website maintenance", "Web development", "Customer service"],
    },
    {
      period: "2017",
      company: "Legal office (client support)",
      title: "Records & IT Support",
      summary:
        "Checked client account information under supervision and provided recommendations on software for processing files.",
      skills: ["Records", "IT support", "Software evaluation"],
    },
    {
      period: "2026",
      company: "Hato Hone St John",
      title: "Caring Caller volunteer",
      summary:
        "Participate in the Caring Caller service and contribute volunteer-perspective feedback on workflows and privacy. The independent demo shown in Projects is not a St John deployment.",
      skills: ["Volunteering", "Communication", "Workflow analysis"],
    },
  ],
  education: [
    {
      period: "2021 — 2022",
      institution: "Unitec Institute of Technology",
      qualification: "Postgraduate Diploma in Computing · 120 Level 8 credits",
      detail:
        "Data Science A+ · Internet of Things A- · Machine Learning B+ · Mobile & Wireless Communications B · Cyber Security & Cloud Computing B · Adaptive Business Intelligence B · IT Project Management B · Cloud Computing C+",
    },
    {
      period: "2014 — 2018",
      institution: "Whitireia Community Polytechnic",
      qualification: "Bachelor of Information Technology",
      detail: "Software development, web technologies, databases, information systems, and programming.",
    },
  ],
};
