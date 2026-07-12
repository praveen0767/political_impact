import { 
  Activity, Globe, Search, LayoutDashboard, Megaphone, MonitorSmartphone, 
  Paintbrush, Users, Radio, FileText, GraduationCap, MessagesSquare, 
  Calendar, Building2, Briefcase, ShieldAlert, ClipboardCheck, Laptop, 
  Flag, UserCircle 
} from "lucide-react";

export const services = [
  {
    id: "election-campaign-management",
    title: "Election Campaign Management",
    icon: Activity,
    shortDescription: "End-to-end campaign planning and execution with war room operations.",
    overview: "We provide comprehensive, end-to-end election campaign management services designed to optimize candidate positioning and ensure polling day success. From the initial strategic blueprint to final Get-Out-The-Vote (GOTV) operations, our team acts as an extension of your campaign.",
    deliverables: [
      "Constituency-specific campaign strategy",
      "Election war room setup and operations",
      "Campaign calendar and scheduling",
      "Candidate positioning and messaging",
      "Manifesto planning support",
      "Polling day management",
      "Get-Out-The-Vote (GOTV) operations",
      "Election monitoring and reporting"
    ]
  },
  {
    id: "political-strategy-advisory",
    title: "Political Strategy & Advisory",
    icon: Globe,
    shortDescription: "Landscape assessment, coalition strategy, and crisis management planning.",
    overview: "Navigating the complex political landscape requires foresight and adaptability. Our strategic advisory services provide political leaders and parties with actionable insights to outmaneuver the opposition and build strong, sustainable coalitions.",
    deliverables: [
      "Political landscape assessment",
      "Constituency analysis",
      "Opposition strategy assessment",
      "Campaign roadmap development",
      "Leadership advisory",
      "Coalition and alliance strategy",
      "Crisis management planning",
      "Political risk analysis"
    ]
  },
  {
    id: "electoral-research-intelligence",
    title: "Electoral Research & Intelligence",
    icon: Search,
    shortDescription: "Opinion polls, demographic profiling, and voter behaviour analysis.",
    overview: "Data-driven research is the foundation of every successful campaign. We conduct rigorous opinion polls, demographic profiling, and booth-level analysis to uncover critical voter insights and electoral trends.",
    deliverables: [
      "Opinion polls and Pre-election surveys",
      "Exit polls and Post-election studies",
      "Voter behaviour analysis",
      "Demographic profiling",
      "Booth-level analysis",
      "Constituency mapping",
      "Swing voter identification",
      "Competitor intelligence & Sentiment analysis"
    ]
  },
  {
    id: "data-analytics-technology",
    title: "Data Analytics & Technology",
    icon: LayoutDashboard,
    shortDescription: "AI-assisted insights, GIS mapping, and digital war room analytics.",
    overview: "We leverage cutting-edge technology to transform raw data into actionable political intelligence. Our GIS mapping and AI-assisted predictive models give your campaign a decisive technological advantage.",
    deliverables: [
      "Voter database management",
      "GIS-based electoral mapping",
      "Data visualization dashboards",
      "Campaign performance analytics",
      "AI-assisted voter insights",
      "Predictive electoral modelling",
      "Digital war room analytics",
      "CRM for political campaigns"
    ]
  },
  {
    id: "political-communication",
    title: "Political Communication",
    icon: Megaphone,
    shortDescription: "Campaign messaging, manifesto drafting, and narrative development.",
    overview: "Effective communication shapes public perception. We craft compelling narratives, draft powerful speeches, and manage crisis communications to ensure your message resonates with the electorate.",
    deliverables: [
      "Campaign messaging",
      "Speech writing and Press releases",
      "Political content writing",
      "Manifesto drafting",
      "Debate preparation",
      "Public relations strategy",
      "Media briefing support",
      "Crisis communication and Narrative development"
    ]
  },
  {
    id: "digital-campaigning",
    title: "Digital Campaigning",
    icon: MonitorSmartphone,
    shortDescription: "Social media strategy, WhatsApp management, and online reputation.",
    overview: "In the digital age, elections are won online as much as on the ground. We execute targeted digital campaigns across social media, WhatsApp, and Telegram to mobilize supporters and counter misinformation.",
    deliverables: [
      "Social media strategy and management",
      "Digital advertising and Content creation",
      "Graphic design and Video production",
      "Short-form campaign videos",
      "WhatsApp and Telegram community management",
      "SMS and Email campaigns",
      "Influencer outreach",
      "Online reputation management"
    ]
  },
  {
    id: "branding-creative-services",
    title: "Branding & Creative Services",
    icon: Paintbrush,
    shortDescription: "Political brand development, candidate image building, and design.",
    overview: "A strong political brand builds trust and recognition. Our creative team designs visually striking logos, slogans, and campaign merchandise that capture the essence of your political vision.",
    deliverables: [
      "Political brand development",
      "Candidate image building",
      "Campaign logo and slogan creation",
      "Visual identity design",
      "Poster and banner design",
      "Hoarding creatives",
      "Campaign merchandise design",
      "Event branding"
    ]
  },
  {
    id: "grassroots-field-operations",
    title: "Grassroots & Field Operations",
    icon: Users,
    shortDescription: "Booth management, cadre training, and door-to-door planning.",
    overview: "Elections are ultimately won on the ground. We organize and execute massive grassroots operations, from booth management and cadre training to large-scale padyatras and door-to-door outreach.",
    deliverables: [
      "Booth management and Volunteer recruitment",
      "Cadre training",
      "Door-to-door campaign planning",
      "Padyatra management",
      "Public meeting coordination",
      "Roadshow planning",
      "Village and Ward-level campaign coordination",
      "Community engagement programmes"
    ]
  },
  {
    id: "media-relations",
    title: "Media Relations",
    icon: Radio,
    shortDescription: "TV, print, and digital media coordination and monitoring.",
    overview: "We ensure your campaign maintains a strong and positive presence across all media channels. From press conferences to interview preparation, we manage your relationship with the press.",
    deliverables: [
      "Television media coordination",
      "Print media engagement",
      "Digital media strategy",
      "Press conference management",
      "Interview preparation",
      "Media monitoring",
      "Reputation management"
    ]
  },
  {
    id: "public-policy-governance",
    title: "Public Policy & Governance",
    icon: FileText,
    shortDescription: "Policy research, governance assessments, and impact studies.",
    overview: "For elected representatives and governments, we provide expert policy research and governance assessments to ensure policies are effective, impactful, and aligned with citizen needs.",
    deliverables: [
      "Public policy research",
      "Governance assessments",
      "Policy drafting support",
      "Impact assessment studies",
      "Citizen feedback analysis",
      "Government programme evaluation",
      "Stakeholder consultations",
      "Development planning"
    ]
  },
  {
    id: "political-training-capacity-building",
    title: "Political Training & Capacity Building",
    icon: GraduationCap,
    shortDescription: "Candidate training, leadership development, and media coaching.",
    overview: "We empower political leaders and their teams with the skills they need to succeed. Our workshops cover public speaking, debate coaching, and advanced campaign management.",
    deliverables: [
      "Candidate training",
      "Leadership development",
      "Public speaking workshops",
      "Media training and Debate coaching",
      "Campaign management training",
      "Booth agent training",
      "Volunteer orientation",
      "Digital campaign workshops"
    ]
  },
  {
    id: "public-opinion-citizen-engagement",
    title: "Public Opinion & Citizen Engagement",
    icon: MessagesSquare,
    shortDescription: "Town hall meetings, public consultations, and issue-based campaigns.",
    overview: "Democratic leadership requires constant dialogue with citizens. We facilitate town halls, community outreach, and feedback management systems to keep you connected with the electorate.",
    deliverables: [
      "Town hall meetings",
      "Public consultations",
      "Community outreach programmes",
      "Issue-based campaigns",
      "Citizen grievance collection",
      "Public perception studies",
      "Feedback management systems"
    ]
  },
  {
    id: "event-campaign-management",
    title: "Event & Campaign Management",
    icon: Calendar,
    shortDescription: "Political rallies, public meetings, and campaign launches.",
    overview: "We organize impactful political events that project strength and mobilize supporters. From massive rallies to targeted youth engagement events, we handle all logistics and execution.",
    deliverables: [
      "Political rallies",
      "Public meetings",
      "Press conferences",
      "Campaign launches",
      "Roadshows",
      "Youth engagement events",
      "Women's outreach programmes",
      "Cultural and community events",
      "Volunteer conventions"
    ]
  },
  {
    id: "legislative-representative-support",
    title: "Legislative & Representative Support",
    icon: Building2,
    shortDescription: "MLA/MP office support, public grievance management.",
    overview: "We support elected representatives in their day-to-day legislative duties, ensuring effective constituency management, project monitoring, and responsive public service.",
    deliverables: [
      "MLA and MP office support",
      "Constituency management systems",
      "Public grievance management",
      "Performance reporting",
      "Development project monitoring",
      "Legislative research",
      "Speech and briefing notes"
    ]
  },
  {
    id: "corporate-public-affairs",
    title: "Corporate Public Affairs",
    icon: Briefcase,
    shortDescription: "Government relations, policy advocacy, and stakeholder engagement.",
    overview: "We help corporate entities navigate the complex regulatory and political environment. Our public affairs advisory services build constructive relationships between businesses and government.",
    deliverables: [
      "Government relations",
      "Policy advocacy",
      "Stakeholder engagement",
      "CSR communication strategy",
      "Regulatory monitoring",
      "Public affairs advisory"
    ]
  },
  {
    id: "reputation-crisis-management",
    title: "Reputation & Crisis Management",
    icon: ShieldAlert,
    shortDescription: "Political crisis response and online reputation monitoring.",
    overview: "In times of crisis, rapid and strategic communication is vital. We provide round-the-clock crisis management to protect your political image and counter misinformation effectively.",
    deliverables: [
      "Political crisis response",
      "Media crisis management",
      "Online reputation monitoring",
      "Fact-check and misinformation response",
      "Strategic communication during crises",
      "Image restoration campaigns"
    ]
  },
  {
    id: "survey-field-research-services",
    title: "Survey & Field Research Services",
    icon: ClipboardCheck,
    shortDescription: "Household surveys, focus group discussions, and perception studies.",
    overview: "Our extensive network of field researchers conducts massive on-ground surveys and focus groups, delivering verified, high-quality data to inform your strategic decisions.",
    deliverables: [
      "Household surveys",
      "Focus group discussions (FGDs)",
      "Key informant interviews (KIIs)",
      "Socio-economic surveys",
      "Political perception studies",
      "Development impact assessments",
      "Field data collection and verification"
    ]
  },
  {
    id: "technology-solutions",
    title: "Technology Solutions",
    icon: Laptop,
    shortDescription: "Campaign management software, mobile survey apps, and dashboards.",
    overview: "We build and deploy customized technology infrastructure for modern political campaigns, ensuring data security and real-time operational oversight.",
    deliverables: [
      "Campaign management software",
      "Mobile survey applications",
      "Volunteer management platforms",
      "Voter contact management systems",
      "Digital dashboards",
      "Election monitoring systems",
      "Data security and analytics solutions"
    ]
  },
  {
    id: "advocacy-issue-based-campaigns",
    title: "Advocacy & Issue-Based Campaigns",
    icon: Flag,
    shortDescription: "Awareness campaigns, civil society engagement, and mobilisation.",
    overview: "We design and execute targeted advocacy campaigns that raise awareness, mobilize communities, and drive policy change around critical social and political issues.",
    deliverables: [
      "Awareness campaigns",
      "Public advocacy initiatives",
      "Civil society engagement",
      "Youth mobilisation",
      "Women's participation programmes",
      "Social impact communication",
      "Policy advocacy campaigns"
    ]
  },
  {
    id: "consultancy-independent-candidates",
    title: "Consultancy for Independent Candidates",
    icon: UserCircle,
    shortDescription: "Launch strategy, party organisation, and electoral expansion.",
    overview: "We offer specialized consulting for independent candidates and new political parties, providing the strategic framework and infrastructure needed to launch and scale successfully.",
    deliverables: [
      "Political launch strategy",
      "Party organisation development",
      "Membership drives",
      "Candidate selection support",
      "Electoral expansion strategy",
      "Campaign infrastructure setup"
    ]
  }
];
