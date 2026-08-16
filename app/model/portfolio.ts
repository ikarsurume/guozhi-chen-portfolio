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
  updatedAt: "2026-08-16",
  projects: [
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
      id: "iot-monitoring",
      title: "IoT environmental monitoring",
      category: "systems",
      label: "Raspberry Pi · REST · Data",
      summary:
        "Designed a Raspberry Pi and Sense HAT workflow to capture temperature, pressure, and humidity, then send JSON readings to a RestDB NoSQL backend over HTTP.",
      outcome:
        "Analysed 11,651 sensor readings in R, investigated abnormal values, and documented connectivity, usability, performance, and security test considerations.",
      evidence: "Unitec ISCG8052 · Internet of Things · Grade A-",
      skills: ["Raspberry Pi", "Sense HAT", "Python", "HTTP", "JSON", "REST", "NoSQL", "R"],
    },
    {
      id: "licence-plate",
      title: "Licence-plate detection and OCR",
      category: "data",
      label: "TensorFlow · Computer vision",
      summary:
        "Built and documented a detection workflow using TensorFlow Object Detection, SSD MobileNet V2, labelled train/test images, bounding boxes, and EasyOCR.",
      outcome:
        "Worked through environment verification, TFRecord preparation, transfer-learning configuration, model training, image detection, and OCR result filtering.",
      evidence: "Unitec ISCG8050 · Machine Learning · Grade B+",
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
        "Analysed social-engineering, malware, unused-account, endpoint, and system-vulnerability risks across people, devices, and cloud-connected environments.",
      outcome:
        "Converted a broad threat taxonomy into practical mitigation priorities and clearer security-control decisions.",
      evidence: "Unitec ISCG8047 · Cyber Security and Cloud Computing · Grade B",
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
        "Produced Tableau forecasts and district-level views alongside Excel and R analysis to make public-health trends easier to interpret.",
      evidence: "Unitec ISCG8043 · Adaptive Business Intelligence · Grade B",
      skills: ["Tableau", "Excel", "R", "Time series", "Data visualisation", "Team delivery"],
    },
    {
      id: "33go",
      title: "33GO responsive web interface",
      category: "web",
      label: "Vue · MVVM · AJAX",
      summary:
        "Contributed to a responsive Vue interface using router navigation, MVVM two-way binding, local storage, and asynchronous API interaction.",
      outcome:
        "Connected UI behaviour to customer-facing requirements while working with Vuex, Webpack, Axios, JavaScript ES6, Node.js, and NPM.",
      evidence: "TV33 · Associate IT Support Technician internship",
      skills: ["Vue", "Vuex", "JavaScript", "Axios", "Webpack", "Responsive design", "MVVM"],
    },
  ],
  roles: [
    {
      period: "2023 — Present",
      company: "TOKYO FOOD Co., LTD",
      title: "Logistics & Operations Staff",
      summary:
        "Maintain accurate stock information, complete quality checks and stocktakes, coordinate inbound and outbound work, support customers and colleagues across languages, and contribute to workflow and website improvements.",
      skills: ["Operational accuracy", "Process improvement", "Inventory systems", "Coordination"],
    },
    {
      period: "2022 — 2023",
      company: "Greenstar Wholesale Holding Ltd",
      title: "Warehouse Assistant & Customer Service",
      summary:
        "Updated Excel inventory records, handled product and dispatch checks, supported sales enquiries, and improved day-to-day stock visibility and organisation.",
      skills: ["Excel", "Customer support", "Quality control", "Data accuracy"],
    },
    {
      period: "2022",
      company: "LECHO International Limited",
      title: "IT Support Technician",
      summary:
        "Configured and maintained POS systems, supported customer-specific interfaces, troubleshot technical enquiries, assisted demonstrations, and translated user needs into practical technical responses.",
      skills: ["Technical support", "POS systems", "Troubleshooting", "User support"],
    },
    {
      period: "2018 — 2020",
      company: "TV33 · Atua Trading",
      title: "Web & Technology Roles",
      summary:
        "Contributed to a responsive Vue application, then produced and maintained a business website while supporting sales and customer enquiries.",
      skills: ["Vue", "Responsive UI", "Website maintenance", "Customer requirements"],
    },
    {
      period: "2017",
      company: "Lucror Foreign Exchange",
      title: "Office & IT Support Assistant",
      summary:
        "Maintained accurate customer and compliance records, supported information-processing tasks, and helped select suitable software for reliable file handling.",
      skills: ["IT support", "Records", "Confidentiality", "Software evaluation"],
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
