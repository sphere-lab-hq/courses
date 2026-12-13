// =========================================================================
// SPHERE LAB — CENTRALIZED SITE DATA
// Edit publications, people, grants, projects, news, or gallery here once,
// and every page on https://sphere-lab-hq.github.io/ updates automatically.
// =========================================================================

window.SPHERE_DATA = {
  // Change theme to: "tsu" (Bright TSU Blue + Warm Gold - Default), "navy", "teal", or "soil"
  theme: "tsu",

  labName: "SPHERE Lab",
  labFull: "Soil Physics, Hydrology, and Environmental Research Lab",
  tagline: "Linking soil processes to environmental function—for water, ecosystems, and people.",
  piName: "Dr. Felix A. Ogunmokun",
  institution: "Tennessee State University",
  department: "Department of Environmental Sciences",
  email: "fogunmok@tnstate.edu",
  phone: "(615) 963-5119",
  office: "Room 204H, Farrell-Westbrook Agricultural Complex (The Barn)",
  address: "3500 John A Merritt Blvd, Nashville, TN 37209",
  scholarUrl: "https://scholar.google.com/citations?user=_-RU2I8AAAAJ&hl=en",
  githubUrl: "https://github.com/sphere-lab-hq",
  coursesUrl: "https://sphere-lab-hq.github.io/courses/",

  heroSlides: [
    {
      src: "images/gallery-1.jpg",
      title: "SPHERE Lab Field Campaign",
      caption: "Field soil sampling and hydrological characterization across Tennessee managed and forest landscapes."
    },
    {
      src: "images/gallery-5.jpg",
      title: "Vadose Zone Instrumentation",
      caption: "Suction lysimeters, ERT, and soil moisture sensors monitoring water and nutrient transport in agricultural plots."
    },
    {
      src: "images/gallery-6.jpg",
      title: "Soil Physics Laboratory",
      caption: "Controlled soil column experiments evaluating solute transport, surfactant remediation, and wettability."
    },
    {
      src: "images/gallery-2.jpg",
      title: "Training the Next Generation",
      caption: "Hands-on soil profile coring, geophysical sensing, and field hydrology training for TSU students."
    }
  ],

  education: [
    { degree: "Ph.D., Soil and Water Sciences", institution: "The Hebrew University of Jerusalem, Israel", year: "2022", note: "Advisor: Prof. Rony Wallach — Dissertation on wetting-agent remediation of water-repellent soils" },
    { degree: "M.Sc., Environmental Quality Sciences", institution: "The Hebrew University of Jerusalem, Israel", year: "2017", note: "Advisor: Prof. Rony Wallach" },
    { degree: "B.Tech., Agronomy", institution: "Ladoke Akintola University of Technology (LAUTECH), Nigeria", year: "2010", note: "" }
  ],

  experience: [
    { role: "Assistant Professor of Soil Physics", org: "Tennessee State University, Nashville, TN", years: "2025 – Present", summary: "Principal Investigator of the SPHERE Lab; integrates lab experiments, geophysical methods, and numerical modeling to study soil-water processes, contaminant transport, and agricultural sustainability." },
    { role: "Postdoctoral Scholar & Project Manager", org: "University of California, Davis (PI: Prof. Isaya Kisekka)", years: "2022 – 2025", summary: "Led USDA-NRCS CEAP watershed nitrate leaching assessments using Vadose Zone Monitoring Systems (VMS), winter flooding boron leaching trials (ERT, EM-38, Teros 12, HYDRUS-1D), and managed a $10M USDA-NIFA SAS groundwater sustainability project." },
    { role: "Graduate Student Researcher", org: "The Hebrew University of Jerusalem (Advisor: Prof. Rony Wallach)", years: "2017 – 2022", summary: "Characterized preferential flow pathways in water-repellent soils using ERT and quantified surfactant interfacial tension effects on infiltration and agrochemical distribution." }
  ],

  awards: [
    { year: "2024 – 2025", title: "Emerging Leader, Soil and Water Conservation Society (SWCS)" },
    { year: "2024", title: "UC Davis Postdoctoral Travel Award" },
    { year: "2022", title: "Hebrew University of Jerusalem Travel Award" },
    { year: "2017 – 2022", title: "Hebrew University of Jerusalem Graduate Student Scholarship" },
    { year: "2014 – 2016", title: "PEARS Foundation Scholarship" },
    { year: "2009", title: "Ijesa Federation Scholarship for Excellent Students" }
  ],

  service: {
    memberships: [
      "American Geophysical Union (AGU) — Technical Committee Member: Soils Processes & Critical Zone; Unsaturated Zone (2022 – Present)",
      "Soil Science Society of America (SSSA) (2024 – Present)",
      "Soil and Water Conservation Society (SWCS) (2024 – Present)",
      "European Geosciences Union (EGU) (2020 – Present)"
    ],
    leadership: [
      "Chair, Postdoctoral Scholars Association, UC Davis (2024 – 2025)",
      "Project Manager, UC Davis Agricultural Water Center — $10M USDA-NIFA SAS Project (2022 – 2025)",
      "Career Development Officer, Postdoctoral Scholars Association, UC Davis (2022 – 2024)",
      "Executive Member, PhD Student Forum, Hebrew University of Jerusalem (2019 – 2022)"
    ],
    reviewing: [
      "Proceedings of the National Academy of Sciences (PNAS)",
      "Scientific Reports",
      "Vadose Zone Journal",
      "Soil Science Society of America Journal",
      "Journal of Environmental Quality",
      "Agricultural Water Management",
      "Irrigation Science",
      "Environmental Earth Sciences",
      "Journal of Irrigation and Drainage Engineering"
    ]
  },

  researchAreas: [
    {
      id: "wettability",
      tag: "Surface Hydrology",
      title: "Soil Water Repellency & Conservation Management",
      summary: "Investigating the 'wettability paradox'—how long-term no-till, cover cropping, litter accumulation, and poultry litter alter soil organic matter (SOM) composition, surface hydrophobicity, preferential flow, and infiltration across agricultural and forest ecosystems.",
      methods: ["Sessile Drop Goniometry", "Water Drop Penetration Time (WDPT)", "ATR-FTIR Spectroscopy", "Surfactant Remediation", "SOM Fractionation (POM / MAOM)"],
      image: "images/gallery-3.jpg"
    },
    {
      id: "transport",
      tag: "Vadose Zone Transport",
      title: "Contaminant, Nitrate & Solute Transport",
      summary: "Quantifying water movement, nitrate leaching, salinity, and boron transport in managed landscapes by combining Vadose Zone Monitoring Systems (VMS), suction lysimeters, soil columns, and numerical modeling.",
      methods: ["Vadose Zone Monitoring Systems (VMS)", "Suction Lysimeters", "Soil Column Experiments", "HYDRUS-1D / APEX / SWAT+"],
      image: "images/gallery-5.jpg"
    },
    {
      id: "geophysics",
      tag: "Sensing & Geophysics",
      title: "Near-Surface Hydrogeophysics & Soil Sensing",
      summary: "Integrating Electrical Resistivity Tomography (ERT), Electromagnetic Induction (EM-38/EMI), eddy covariance, and in-situ soil moisture sensors to image wetting fronts and optimize water and nutrient use efficiency.",
      methods: ["Electrical Resistivity Tomography (ERT)", "Electromagnetic Induction (EMI / EM-38)", "Eddy Covariance Flux Towers", "Neutron Probe & Teros 12 Sensors"],
      image: "images/gallery-6.jpg"
    }
  ],

  skills: {
    software: ["HYDRUS", "APEX", "SWAT+", "MATLAB", "ArcGIS Pro", "JMP", "ImageJ", "EddyPro"],
    instrumentation: [
      "Electrical Resistivity Tomography (ERT)",
      "Electromagnetic Induction (EMI / EM-38)",
      "Vadose Zone Monitoring Systems (VMS)",
      "Goniometers (Surface Contact Angle)",
      "Eddy Covariance Flux Towers",
      "Neutron Probe & RF Soil Moisture Sensors",
      "UV-VIS Spectrometers",
      "Rheometer & Viscometer",
      "Laser Scattering Particle Size Analyzer"
    ]
  },

  grants: [
    {
      title: "Turning Cover Crops into Revenue: Quantifying the Impacts of Grazing or Haying Cover Crops on Soil Health and Profitability in No-till Systems",
      sponsor: "USDA SSARE",
      role: "Co-PI",
      amount: "$400,000",
      period: "2026 – 2029",
      status: "Active"
    },
    {
      title: "Evaluating Poultry Manure Application in Corn Systems for Agronomic Performance and Environmental Risk",
      sponsor: "Tennessee Corn Promotion Board (TCPB)",
      role: "PI",
      amount: "$30,000",
      period: "2026 – 2027",
      status: "Active"
    },
    {
      title: "Decoupling Matrix Repellency from Macropore Flow in Forest Soils with Long-Term Litter Accumulation",
      sponsor: "Grant A. Harris Fellowship (Student-Led)",
      role: "PI (Mentor)",
      amount: "$10,000",
      period: "2026",
      status: "Active"
    },
    {
      title: "CDFA Fertilizer Research and Education Program (FREP) Research Grant",
      sponsor: "California Dept. of Food & Agriculture (CDFA – FREP)",
      role: "Co-PI",
      amount: "$300,000",
      period: "2026 – 2028",
      status: "Active"
    },
    {
      title: "USDA NRCS CEAP Watershed Assessment Study (Award # NR193A750023C016)",
      sponsor: "USDA NRCS CEAP",
      role: "Senior Personnel",
      amount: "$800,000",
      period: "2023 – 2027",
      status: "Active"
    },
    {
      title: "Evaluating the Effects of Conservation Practices on Soil Wettability",
      sponsor: "TSU Research & Sponsored Program Seed Grant",
      role: "PI",
      amount: "$5,000",
      period: "2025 – 2026",
      status: "Active"
    },
    {
      title: "Irrigation & Nutrient Management in Processing Tomatoes",
      sponsor: "California Tomato Research Institute",
      role: "Co-PI",
      amount: "$21,000",
      period: "2024 – 2025",
      status: "Completed"
    },
    {
      title: "ICTP Physics Without Frontiers Roadshow Grant — Solute Transport in Porous Media II",
      sponsor: "Abdus Salam International Centre for Theoretical Physics (ICTP)",
      role: "PI",
      amount: "$5,000",
      period: "2024",
      status: "Completed"
    },
    {
      title: "Soil & Water Management in Processing Tomatoes",
      sponsor: "California Tomato Research Institute",
      role: "Co-PI",
      amount: "$15,000",
      period: "2023 – 2024",
      status: "Completed"
    },
    {
      title: "ICTP Physics Without Frontiers Roadshow Grant — Solute Transport in Porous Media I",
      sponsor: "Abdus Salam International Centre for Theoretical Physics (ICTP)",
      role: "PI",
      amount: "$5,000",
      period: "2022",
      status: "Completed"
    }
  ],

  people: [
    {
      group: "Principal Investigator",
      name: "Felix A. Ogunmokun, Ph.D.",
      role: "Assistant Professor of Soil Physics",
      email: "fogunmok@tnstate.edu",
      photo: "images/felix-ogunmokun.jpg",
      initials: "FO",
      bio: "Dr. Ogunmokun earned his Ph.D. (2022) and M.Sc. (2017) from The Hebrew University of Jerusalem and completed postdoctoral research at UC Davis (2022–2025) before joining Tennessee State University in 2025 to lead the SPHERE Lab.",
      links: [
        { label: "Google Scholar", url: "https://scholar.google.com/citations?user=_-RU2I8AAAAJ&hl=en" },
        { label: "GitHub", url: "https://github.com/sphere-lab-hq" }
      ]
    },
    {
      group: "Researchers & Graduate Students",
      name: "A. Akuley-Amenyenu",
      role: "Lab Member / Researcher",
      email: "aakuley@tnstate.edu",
      photo: "images/member-akuley.jpg",
      initials: "AA",
      bio: "Soil wettability, organic matter characterization, and field conservation management experiments."
    },
    {
      group: "Researchers & Graduate Students",
      name: "Dorcas Kayode",
      role: "M.S. Graduate Researcher",
      email: "dkayode@my.tnstate.edu",
      photo: "images/member-kayode.jpg",
      initials: "DK",
      bio: "Investigating the impacts of litter accumulation and conservation management on soil water repellency, macropore flow, and soil hydro-physical health."
    },
    {
      group: "Undergraduate Researchers",
      name: "Chaz Hardy",
      role: "Undergraduate Student Intern",
      email: "chardy12@my.tnstate.edu",
      photo: "images/member-hardy.jpg",
      initials: "CH",
      bio: "Field sampling, laboratory wettability analysis, and variable-rate nitrogen management research."
    },
    {
      group: "Undergraduate Researchers",
      name: "Anthony Lucas",
      role: "Undergraduate Student Intern",
      email: "",
      photo: "images/member-lucas.jpg",
      initials: "AL",
      bio: "Undergraduate field and laboratory assistant supporting SPHERE Lab soil and hydrology projects."
    }
  ],

  mentoredAlumni: [
    { name: "Cassandra Bonfil", level: "Ph.D. Mentee (UC Davis)", note: "Soil nitrate sensing protocols; winner of 3 student presentation contests including 2 at AGU." },
    { name: "Charlie Chen", level: "Ph.D. Mentee (UC Davis)", note: "Co-developed Ph.D. research plan awarded $10,000 Meter Group instrumentation grant." },
    { name: "William N. Lennon", level: "M.Sc. Mentee (UC Davis)", note: "Evaluated deep vadose zone monitoring system performance using bromide tracers." },
    { name: "Foeday Zinnah", level: "M.Sc. Mentee (Hebrew University)", note: "Continued surfactant remediation research in water-repellent agricultural soils." },
    { name: "Undergraduate Mentees (UC Davis)", level: "6 Students", note: "Angelina Carabini, Ian Gomez, Nicolas Almeida, Zixuan Gan, Matthew Maciosek, and Gento Shimamura." }
  ],

  courses: [
    {
      code: "AGSC 2200",
      slug: "agsc2200",
      title: "Fundamentals of Soil Science",
      level: "Undergraduate • 4 Credits",
      term: "Spring",
      description: "Introduces students to soils as natural systems that support plant growth, water movement, nutrient cycling, and environmental quality. Through lectures, laboratory exercises, and field experiences, students gain hands-on experience observing, describing, and evaluating soils in agricultural and environmental settings.",
      topics: ["Soil Formation & Classification", "Soil Texture & Structure", "Soil Water & Aeration", "Nutrient Cycling & Soil Health", "Field Soil Profile Description"],
      appUrl: "https://sphere-lab-hq.github.io/courses/?course=agsc2200-sp27",
      image: "images/teaching-2200.jpg"
    },
    {
      code: "AGSC 4230",
      slug: "agsc4230",
      title: "Soil and Water Conservation",
      level: "Undergraduate",
      term: "Annual",
      description: "Explores how soils, water, and land management interact in landscapes. Students learn how conservation practices influence runoff, erosion, infiltration, water quality, and soil health in agricultural and urban settings, with attention to Tennessee conditions such as heavy rainfall, slope-driven erosion, managed cropland, and pasture systems.",
      topics: ["Rainfall-Runoff & Erosion Mechanics", "Conservation Tillage & Cover Crops", "Watershed & Pasture Management", "Urban & Agricultural Stormwater", "Conservation Planning"],
      appUrl: "",
      image: "images/teaching-4230.jpg"
    },
    {
      code: "AGSC 5700",
      slug: "agsc5700",
      title: "Environmental Soil Physics",
      level: "Graduate • 3 Credits",
      term: "Fall",
      description: "Examines the physical processes governing the movement and storage of water, air, heat, and solutes in soils. Students study soil-water retention, infiltration, hydraulic conductivity, unsaturated flow, soil temperature, and gas transport—combining theory, data interpretation, and applied problem solving.",
      topics: ["Soil-Water Potential & Retention Curves", "Darcy's Law & Richards Equation", "Infiltration & Unsaturated Flow", "Solute & Contaminant Transport", "Soil Heat & Gas Fluxes"],
      appUrl: "https://sphere-lab-hq.github.io/courses/?course=agsc5700-fa27",
      image: "images/gallery-6.jpg"
    }
  ],

  workshops: [
    {
      year: "Feb. 2024",
      title: "School of Solute Transport in Porous Media II: Theory to Modelling",
      location: "Ladoke Akintola University of Technology (LAUTECH), Oyo, Nigeria",
      sponsor: "ICTP Physics Without Frontiers",
      url: "https://indico.ictp.it/event/10619"
    },
    {
      year: "Feb. 2022",
      title: "School of Solute Transport in Porous Media I: Theory to Modelling",
      location: "Ladoke Akintola University of Technology (LAUTECH), Oyo, Nigeria",
      sponsor: "ICTP Physics Without Frontiers",
      url: "https://indico.ictp.it/event/9767/"
    },
    {
      year: "Aug. 2023 & Nov. 2024",
      title: "Guest Lecturer: Introduction to Irrigated Soils",
      location: "California State University, Fresno, CA",
      sponsor: "Invited by Dr. Sangeeta",
      url: ""
    }
  ],

  outreachActivities: [
    {
      period: "2022 – 2025",
      title: "USDA-NIFA SAS: Sustaining Groundwater and Irrigated Agriculture",
      summary: "Organized annual symposiums, workshops, quarterly public newsletters, and stakeholder field days across California, Arizona, and New Mexico."
    },
    {
      period: "August 2024",
      title: "South Korea Agricultural Water Management Delegation Field Tour",
      summary: "Led a pistachio orchard field tour for KSAE, KRC, Saman Corp., and ISAN Corp., demonstrating eddy covariance flux towers, cosmic ray sensors, TDR, drone NDVI/thermal sensing, sap flow, and neutron probes."
    },
    {
      period: "June 2024",
      title: "Toward Sustainable Groundwater in Agriculture — International Field Tour",
      summary: "Hosted delegates from the 3rd International Groundwater Conference at almond and tomato research sites, demonstrating vadose zone monitoring and sustainable groundwater practices."
    },
    {
      period: "June 2023",
      title: "4-H Water Wizard Program (San Mateo County, CA)",
      summary: "Organized an interactive field day for ~70 fifth-grade students exploring urban farms, soil health, and hands-on groundwater modeling."
    },
    {
      period: "November 2023",
      title: "CDFA-FREP Grower Workshop Outreach",
      summary: "Presented nutrient management and nitrate leaching mitigation findings directly to California growers and crop advisors."
    }
  ],

  publications: [
    // Peer-Reviewed Journal Articles
    { type: "journal", year: 2026, title: "Pathways to resilient agricultural water management through contrasting governance systems in California and South Korea", authors: "Do, J., Nam, W.-H., Hong, E.-M., Jeon, M.-G., Yoon, D.-H., Ogunmokun, F. A., & Kisekka, I.", venue: "Scientific Reports, 16, 29371" },
    { type: "journal", year: 2026, title: "Agronomic, Nitrogen Use, and Economic Efficiency of Winter Wheat (Triticum aestivum L.) Under Variable-Rate Versus Uniform Nitrogen Fertilization", authors: "Oppong, J.N., Akumu, C.E., Ogunmokun, F., Anyanwu, S., & Hardy, C.", venue: "Agriculture, 16(3), 295" },
    { type: "journal", year: 2024, title: "Effect of surfactant surface and interfacial tension reduction on infiltration into hydrophobic porous media", authors: "Ogunmokun, F.A., & Wallach, R.", venue: "Geoderma, 441, 116735" },
    { type: "journal", year: 2024, title: "Assessing the impact of recycled water reuse on infiltration and soil structure", authors: "Aldughaishi, U., Grattan, S. R., Nicolas, F., Rao Peddinti, S., Bonfil, C., Ogunmokun, F., Abou Najm, M., Nocco, M., & Kisekka, I.", venue: "Geoderma, 452, 117103" },
    { type: "journal", year: 2024, title: "Evaluating a novel radio frequency-based soil moisture sensor under saline and imperfect installation", authors: "Guerra, A., Nicolas, F., Peddinti, S.R., Ogunmokun, F.A., & Kisekka, I.", venue: "Journal of Natural Resources and Agricultural Ecosystems, 2(3), 119–128" },
    { type: "journal", year: 2023, title: "Assessing salinity impacts on crop yield and economic returns in the Central Valley", authors: "Nicolas, F., Kamai, T., Ben-Gal, A., Ochoa, J., Daccache, A., Ogunmokun, F.A., & Kisekka, I.", venue: "Agricultural Water Management, 287, 108463" },
    { type: "journal", year: 2022, title: "Does biochar affect soil wettability and flow pattern?", authors: "Liu, Z., Ogunmokun, F.A., & Wallach, R.", venue: "Geoderma, 417, 115826" },
    { type: "journal", year: 2021, title: "Remediating the adverse effects of treated wastewater irrigation by repeated on-surface surfactant application", authors: "Ogunmokun, F.A., & Wallach, R.", venue: "Water Resources Research, 57, e2020WR029429" },
    { type: "journal", year: 2020, title: "The influence of surfactant-application method on the effectiveness of water-repellent soil remediation", authors: "Ogunmokun, F.A., Liu, Z., & Wallach, R.", venue: "Geoderma, 362, 114081" },

    // Submitted / Under Review
    { type: "submitted", year: 2026, title: "Use of Nonionic Surfactants to Mitigate Salinity and Improve Water and Nutrient Distribution in Water-Repellent Arid Soils", authors: "Ogunmokun, F.A., & Wallach, R.", venue: "Under Review" },
    { type: "submitted", year: 2026, title: "Evaluating the efficacy of winter flooding for boron toxicity mitigation in an almond orchard", authors: "Ogunmokun, F.A., Osterman, G. K., Nicolas, F., Li, X., & Kisekka, I.", venue: "Submitted Manuscript" },

    // Selected Oral Presentations
    { type: "oral", year: 2026, title: "Remediating Fingered Flow and Solute Accumulation in Water-Repellent Agricultural Soils", authors: "Ogunmokun, F.A., & Wallach, R.", venue: "CANVAS, Portland, OR, USA" },
    { type: "oral", year: 2026, title: "From Forest Floor to Flow: How Litter Types Influence Forest Soil Wettability (*Student presentation)", authors: "*Kayode, D., Akuley-Amenyenu, A., & Ogunmokun, F.A.", venue: "136th Meeting of the Tennessee Academy of Science, Lebanon, TN, USA" },
    { type: "oral", year: 2026, title: "NATURE'S UMBRELLA: How Fallen Leaves Waterproof the Forest Floor (*Student presentation)", authors: "*Kayode, D., & Ogunmokun, F.A.", venue: "TSU College of Agriculture Graduate Student Research Symposium, Nashville, TN, USA" },
    { type: "oral", year: 2026, title: "Deep Roots, Altered Flow: Vegetation effects on soil water repellency in forest soils (*Student presentation)", authors: "*Kayode, D., Akuley-Amenyenu, A., & Ogunmokun, F.A.", venue: "84th Professional Agricultural Workers Conference (PAWC), Tuskegee, AL, USA" },
    { type: "oral", year: 2026, title: "Assessment of winter wheat crop canopy greenness, yield, nitrogen content, and cost efficiency under variable-rate and uniform nitrogen fertilization", authors: "Oppong, J.N., Akumu, C., Ogunmokun, F.A., & Hardy, C.", venue: "Association of 1890 Biennial Research Symposium, New Orleans, LA, USA" },
    { type: "oral", year: 2025, title: "Assessing the effectiveness of conservation practices in mitigating nitrate leaching to groundwater in the Central Valley of California", authors: "Ogunmokun, F.A., Harter, T., & Kisekka, I.", venue: "14th National Monitoring Conference (NWQMC), Green Bay, WI, USA" },
    { type: "oral", year: 2025, title: "Extreme weather impacts on nitrate leaching to groundwater: A field scale assessment in the Central Valley", authors: "Kisekka, I., Raij-Hoffman, I.R., Ogunmokun, F.A., Lennon, W.L., Dahan, O.D., & Harter, T.", venue: "LuWQ2025, Aarhus, Denmark" },
    { type: "oral", year: 2024, title: "Assessing the effect of irrigation and fertilization practices on nonpoint source nitrate leaching into groundwater", authors: "Ogunmokun, F.A., Harter, T., & Kisekka, I.", venue: "American Geophysical Union (AGU) Fall Meeting, Washington, D.C., USA" },
    { type: "oral", year: 2024, title: "Assessing the effectiveness of conservation practices for mitigating nitrate leaching to groundwater in the Central Valley of California", authors: "Ogunmokun, F.A., Jordan, S., Bonfil, C., Armstrong, C., McMenomey, D., Oker, T.E., Brown, P.H., Harter, T., & Kisekka, I.", venue: "ASA, CSSA & SSSA Annual Meeting, San Antonio, TX, USA" },
    { type: "oral", year: 2023, title: "Groundwater and sustainable agricultural systems under a changing climate in the Southwest US (Invited Talk)", authors: "Kisekka, I., Hillyer, C., Ogunmokun, F.A., Longley, K., Nocco, M.A., Brown, P., Bradford, S.A., & Harter, T.", venue: "American Geophysical Union (AGU) Fall Meeting, San Francisco, CA, USA" },
    { type: "oral", year: 2022, title: "Understanding the dynamics of surfactants application on infiltration into hydrophobic porous media", authors: "Ogunmokun, F.A., & Wallach, R.", venue: "American Geophysical Union (AGU) Fall Meeting, Chicago, IL, USA" },
    { type: "oral", year: 2022, title: "Surfactant application via drippers for water repellent soil remediation enhances agrochemicals leaching through preferential flow pathways", authors: "Ogunmokun, F.A., & Wallach, R.", venue: "European Geosciences Union (EGU), Vienna, Austria" },

    // Selected Poster Presentations
    { type: "poster", year: 2026, title: "Soil Organic Matter Composition and Management Impacts on Soil Wettability Under Tennessee Cropping Systems (*Student presentation)", authors: "*Kayode, D., Ogunmokun, F.A., Akuley-Amenyenu, A., & Adotey, N.", venue: "CANVAS, Portland, OR, USA" },
    { type: "poster", year: 2026, title: "Does agricultural management drive soil hydrophobicity? Investigating the interplay of tillage, cover crops, and organic amendments (*Student presentation)", authors: "*Kayode, D., Akuley-Amenyenu, A., Gamage, L., Li, J., & Ogunmokun, F.A.", venue: "Tennessee State University Research Symposium, Nashville, TN, USA" },
    { type: "poster", year: 2026, title: "Soil organic matter composition and management impacts on soil wettability in Tennessee cropping systems", authors: "Ogunmokun, F.A., Kayode, D., Akuley-Amenyenu, A., Ayodele, M., Oladeji, S., Hardy, C., & Adotey, N.", venue: "Association of 1890 Biennial Research Symposium, New Orleans, LA, USA" },
    { type: "poster", year: 2024, title: "Monitoring nitrate contamination in groundwater under intensive irrigated agriculture in California's Central Valley", authors: "Ogunmokun, F.A., Jordan, S., Bonfil, C., Harter, T., & Kisekka, I.", venue: "79th Soil and Water Conservation Society Conference, Myrtle Beach, SC, USA" },
    { type: "poster", year: 2024, title: "Assessing the effectiveness of winter flooding in leaching boron out of the root zone of almond orchards", authors: "Ogunmokun, F.A., Osterman, G.K., Nicolas, F., Li, X., Zapata, M., & Kisekka, I.", venue: "2nd Annual USDA-NIFA SW GW Symposium, Tempe, AZ, USA" },
    { type: "poster", year: 2023, title: "Delineating the wetting front in an almond orchard by sparse norm regularized electrical resistivity tomography inversion", authors: "Li, X., Zapata, M., Osterman, G.K., Bradford, S.A., Dahlke, H.E., Ogunmokun, F.A., & Kisekka, I.", venue: "American Geophysical Union (AGU) Fall Meeting, San Francisco, CA, USA" }
  ],

  news: [
    {
      date: "2026",
      tag: "Grant Award",
      title: "SPHERE Lab awarded $400k USDA SSARE Co-PI grant & $30k TCPB PI grant",
      summary: "New funding supports research on grazing/haying cover crops in no-till systems and evaluating poultry manure application in Tennessee corn systems."
    },
    {
      date: "2026",
      tag: "Student Award",
      title: "Grant A. Harris Fellowship ($10k) awarded for forest soil repellency research",
      summary: "Student-led project decoupling matrix repellency from macropore flow in forest soils with long-term litter accumulation."
    },
    {
      date: "2026",
      tag: "Publication",
      title: "Two new peer-reviewed articles published in Scientific Reports and Agriculture",
      summary: "Recent publications examine resilient agricultural water governance (Scientific Reports) and variable-rate nitrogen fertilization in winter wheat (Agriculture, co-authored with Chaz Hardy)."
    },
    {
      date: "2026",
      tag: "Conference",
      title: "Strong SPHERE Lab presence at CANVAS, PAWC, TAS, and 1890 Symposium",
      summary: "Dr. Ogunmokun and M.S. student Dorcas Kayode presented multiple oral and poster talks on forest and agricultural soil wettability."
    }
  ],

  openings: [
    {
      role: "Graduate Research Assistants (M.S. / Ph.D.)",
      area: "Soil Physics, Vadose Zone Hydrology & Hydrogeophysics",
      description: "Motivated students interested in field experimentation, laboratory soil hydraulics, geophysical sensing (ERT/EMI), or numerical modeling (HYDRUS/APEX/SWAT+) are encouraged to email Dr. Ogunmokun with a CV and brief research statement."
    },
    {
      role: "Undergraduate Research Interns (TSU)",
      area: "Field Sampling & Laboratory Soil Analysis",
      description: "Tennessee State University undergraduates seeking hands-on experience in soil science, environmental sampling, and data analysis are welcome to inquire each semester."
    }
  ],

  gallery: [
    { src: "images/gallery-1.jpg", category: "Team", year: "2026", caption: "SPHERE Lab team during the 2026 forest soils field campaign" },
    { src: "images/gallery-2.jpg", category: "Fieldwork", year: "2026", caption: "Deep soil coring and profile sampling in the field" },
    { src: "images/gallery-3.jpg", category: "Fieldwork", year: "2026", caption: "Collecting undisturbed surface soil cores from agricultural plots" },
    { src: "images/gallery-4.jpg", category: "Fieldwork", year: "2026", caption: "Sample processing and cold storage during field campaigns" },
    { src: "images/gallery-5.jpg", category: "Equipment", year: "2026", caption: "Suction lysimeters installed in corn experimental plots" },
    { src: "images/gallery-6.jpg", category: "Lab", year: "2026", caption: "Repacked soil columns for laboratory solute transport experiments" }
  ]
};
