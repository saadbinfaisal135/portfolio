// ALL TEXT AND DATA LIVES HERE. Edit this file to change the site.

const img = (p) => `/images/${p}`

export const profile = {
  name: 'Saad Bin Faisal',
  headline: 'GIS Analyst | Web Developer | Data Analyst',
  tagline: 'Software Development · Data Engineering · Geospatial Technologies',
  location: 'Lahore, Punjab, Pakistan',
  coords: { lat: 31.5204, lon: 74.3587 },
  email: 'binfaisalsaad43@gmail.com',
  phone: '+92 320 4060053',
  linkedin: 'https://www.linkedin.com/in/saad-bin-faisal/',
  github: 'https://github.com/saadbinfaisal135/',
  // Set to true once you have a corrected résumé PDF in public/documents/resume.pdf
  showResume: false,
  resume: 'documents/resume.pdf',
}

export const hero = {
  roles: ['GIS Analyst', 'Web Developer', 'Data Analyst'],
  headline: ['Building at the', 'Intersection of', 'Code, Data &', 'Geography.'],
  intro:
    "I'm Saad Bin Faisal, a GIS graduate exploring the intersection of software development, data engineering, and geospatial technologies. I enjoy building digital applications, working with structured information, and transforming complex datasets into practical solutions.",
  badges: ['BS Geographical Information Systems', 'University of the Punjab · 2022–2026'],
}

export const marquee = [
  'Software Development', 'Data Engineering', 'PostgreSQL', 'Web GIS', 'Remote Sensing',
  'Node.js', 'React', 'Spatial Analysis', 'Google Earth Engine', 'Leaflet', 'ArcGIS',
]

export const about = {
  headline: 'Different disciplines. One technical curiosity.',
  paragraphs: [
    "I'm a graduate of the University of the Punjab, where I studied Geographical Information Systems. What began as an interest in maps turned into something broader: an interest in how information is collected, structured, stored and put to use.",
    'Along the way I picked up programming, with JavaScript, Node.js and React for the web, and Java, object-oriented design and data structures from the classroom. I like building things people can actually click through.',
    'Databases became the part I trust most. Designing relational schemas in PostgreSQL, loading messy data into clean structures and validating it before it ships is quiet work that decides whether an application holds up.',
    "Geography is the thread through all of it. I've worked with Landsat imagery in Google Earth Engine, digitised land-parcel grids in ArcMap and put spatial data on the web with Leaflet. I like problems where location is part of the answer.",
    "I'm early in my career and I'd rather say so plainly than oversell it. I'm looking for a role where I can keep building, learn from experienced engineers and contribute to real software and data work.",
  ],
  interests: [
    { icon: 'code', title: 'Software Development', text: 'Web applications with React, Node.js and Express, from interface to API.' },
    { icon: 'database', title: 'Data & Databases', text: 'Relational schemas, ingestion pipelines and structured data in PostgreSQL.' },
    { icon: 'globe', title: 'Geospatial Technologies', text: 'Remote sensing, spatial analysis, cadastral mapping and web mapping.' },
  ],
}

// level: used = applied in projects | studied = academic | learning = in progress
export const skillFilters = [
  { id: 'all', label: 'All' },
  { id: 'used', label: 'Used in projects' },
  { id: 'studied', label: 'Studied' },
  { id: 'learning', label: 'Learning' },
]

export const skills = [
  {
    group: 'Software & Web',
    items: [
      ['JavaScript', 'used'], ['HTML5', 'used'], ['CSS3', 'used'], ['React.js', 'used'], ['Node.js', 'used'],
      ['Express.js', 'used'], ['Tailwind CSS', 'used'], ['REST API fundamentals', 'used'], ['WordPress', 'used'],
      ['Java', 'studied'], ['Object-oriented programming', 'studied'], ['Data structures & algorithms', 'studied'],
      ['Programming fundamentals', 'studied'], ['Advanced JavaScript', 'learning'], ['Backend development', 'learning'],
      ['Modern software engineering practices', 'learning'],
    ],
  },
  {
    group: 'Data & Databases',
    items: [
      ['PostgreSQL', 'used'], ['SQL', 'used'], ['Relational databases', 'used'], ['Structured data management', 'used'],
      ['Geodatabase organisation', 'used'], ['Metadata management', 'used'], ['Data preparation & validation', 'used'],
      ['Data extraction', 'used'], ['ETL concepts', 'used'], ['SQL & database optimisation', 'learning'],
      ['Data engineering fundamentals', 'learning'],
    ],
  },
  {
    group: 'Geospatial & Remote Sensing',
    items: [
      ['ArcGIS / ArcMap', 'used'], ['Google Earth Engine', 'used'], ['Leaflet.js', 'used'], ['Web mapping', 'used'],
      ['Remote sensing', 'used'], ['Spatial analysis', 'used'], ['Spatial data processing', 'used'], ['NDVI', 'used'],
      ['NDBI', 'used'], ['Supervised classification', 'used'], ['Cadastral mapping', 'used'], ['Analytical interpretation', 'used'],
      ['Land information systems', 'studied'],
    ],
  },
]

export const projects = [
  {
    slug: 'campus-navigation',
    index: '01',
    title: 'PU Bus Route Mapping & Navigation Portal',
    short: 'Campus Navigation Portal',
    kind: 'Final Year Project · Team project · May 2026',
    cover: img('projects/campus-navigation/routes-network.jpg'),
    summary:
      'A full-stack web portal that maps University of the Punjab bus routes, campus landmarks and nearest-stop lookups on an interactive map, with student accounts and an admin portal.',
    tags: ['React 18', 'Leaflet', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'JWT'],
    links: [{ label: 'Source on GitHub', href: 'https://github.com/saadbinfaisal135/pu-bus-navigation-portal' },
      { label: 'Read the Project Report', href: 'documents/fyp-project-report.pdf' }
    ],
    facts: [
      ['Architecture', 'Three-tier: React + Leaflet, Express REST API, PostgreSQL'],
      ['Map data', 'About 107 verified campus points of interest'],
      ['Testing', '8 functional test cases passed'],
      ['Status', 'Ready to deploy; source public on GitHub'],
    ],
    role: [
      'Product concept, interface layout and frontend direction.',
      'Data loading and ingestion pipelines with Node.js, Express and PostgreSQL.',
      'Relational schemas for authentication, the admin dashboard and spatial route data.',
      'Admin dashboard concept and workflows, implemented with AI-assisted development.',
    ],
    problem:
      'Students at a large campus have no single place to see which bus serves which stop, where hostels, departments and gates are, or which route is closest to where they are standing.',
    approach:
      'Routes are stored in PostgreSQL with their stops held as JSONB, so a route and its ordered stops load in one query. The frontend draws routes as polylines with stop markers over OpenStreetMap tiles, and the Node API calculates straight-line distances to answer "nearest route" and radius queries. Stops were ground-truthed on campus with a custom Android coordinate-logging app.',
    features: [
      ['Route explorer', 'Polylines and stop markers for each route, with a "show all routes" view.'],
      ['Campus layers', 'Toggleable layers for departments, hostels, grounds and gates.'],
      ['Nearest route finder', "Compares the user's position against every stop and ranks routes by distance."],
      ['Radius tool', 'A 2 to 16 km buffer around any chosen point.'],
      ['Search & My Location', 'Place search through Nominatim and browser geolocation.'],
      ['Verified accounts', 'Sign-up limited to university e-mail addresses with an e-mailed OTP.'],
      ['Student dashboard', 'Favourite routes, lost-and-found posts and issue reports.'],
      ['Admin portal', 'Route management, user directory, reports and lost-and-found moderation.'],
    ],
    architecture: [
      { tier: 'Frontend', items: ['React 18', 'Leaflet', 'Tailwind CSS', 'CartoDB / OSM tiles', 'Nominatim search'] },
      { tier: 'Backend', items: ['Node.js 20', 'Express 4 REST API', 'JWT authentication', 'Nodemailer OTP e-mail', 'Distance calculation'] },
      { tier: 'Database', items: ['PostgreSQL 16', 'users', 'routes (stops as JSONB)', 'favourites', 'lost & found, reports'] },
    ],
    gallery: [
      { src: img('projects/campus-navigation/routes-network.jpg'), alt: 'All university bus routes drawn on the map', caption: 'Route network: every route and its stops on one map.' },
      { src: img('projects/campus-navigation/hostels-layer.jpg'), alt: 'Hostel layer with an information panel', caption: 'Hostel layer with a detail panel and quick actions.' },
      { src: img('projects/campus-navigation/grounds-layer.jpg'), alt: 'Grounds layer on the campus map', caption: 'Grounds layer.' },
      { src: img('projects/campus-navigation/gates-layer.jpg'), alt: 'Gates layer on the campus map', caption: 'Campus gates layer.' },
      { src: img('projects/campus-navigation/radius-tool.jpg'), alt: 'Radius tool drawing a buffer around a selected point', caption: 'Radius tool: a buffer around a selected location.' },
      { src: img('projects/campus-navigation/nearest-route.jpg'), alt: 'Nearest bus route result for a selected location', caption: 'Nearest-route result for a chosen point.' },
    ],
    limits: [
      'Buses run on a schedule. This is not real-time GPS tracking; live tracking is listed as future work.',
      'Distances are straight-line, not road routing.',
      'Performance figures (spatial queries under one second, API calls around 50 to 100 ms) come from single-user testing.',
    ],
  },
  {
    slug: 'soonda-lis',
    index: '02',
    title: 'Soonda Cadastral Mapping & Spatial Analysis',
    short: 'Soonda Cadastral Mapping',
    kind: 'Land Information Systems · ArcMap',
    cover: img('projects/soonda-lis/massavi-grid.jpg'),
    summary:
      "Digitised Massavi, Murabba and acre parcel grids to a village boundary in ArcMap, then joined the scanned physical Massavi sheets into one continuous image of Soonda in Massavi form.",
    tags: ['ArcMap', 'Geodatabase', 'Georeferencing', 'Raster preparation', 'Cadastral mapping', 'QC'],
    links: [],
    facts: [
      ['Software', 'ArcGIS / ArcMap'],
      ['Grid layers', 'Massavi, Murabba and acre'],
      ['Base imagery', 'Satellite imagery'],
      ['Output', 'Mosaic of the physical Massavi sheets'],
    ],
    role: [
      'Traced the Soonda boundary and built the Massavi, Murabba and acre grid layers to fit it.',
      'Prepared raster data and organised the layers in a structured geodatabase.',
      'Aligned the scanned physical Massavi sheets to the grids and joined them to match the real boundaries.',
      'Ran validation and quality checks on the grids and the final mosaic.',
    ],
    problem:
      'Land records in the Punjab are kept on hand-drawn Massavi sheets. Each sheet covers a small block, so the village as a whole is never visible in one place, and the sheets do not line up with satellite imagery.',
    approach:
      'The boundary was digitised over satellite imagery first. Grid layers in the three traditional units were built inside it, and each scanned sheet was georeferenced to its grid cells. Stitching the sheets together produced one raster that shows the whole village in Massavi form, ready to be overlaid on modern imagery.',
    steps: [
      ['Boundary', 'Digitise the village boundary over satellite imagery.'],
      ['Grids', 'Build acre, Murabba and Massavi grid layers inside the boundary.'],
      ['Georeference', 'Align each scanned Massavi sheet to its grid cells.'],
      ['Mosaic', 'Join the sheets into one image of the village.'],
      ['Quality check', 'Check alignment and attributes layer by layer.'],
    ],
    gallery: [
      { src: img('projects/soonda-lis/boundary.jpg'), alt: 'Soonda boundary traced over satellite imagery', caption: '1. The village boundary over satellite imagery.' },
      { src: img('projects/soonda-lis/grid-overlay.jpg'), alt: 'Massavi grid layer covering the boundary', caption: '2. Massavi grid built to the boundary.' },
      { src: img('projects/soonda-lis/massavi-grid.jpg'), alt: 'Scanned Massavi sheets placed inside the grid', caption: '3. Scanned sheets placed against the grid.' },
      { src: img('projects/soonda-lis/mosaic.jpg'), alt: 'Close-up of joined physical Massavi sheets with the grid on top', caption: '4. Detail of the joined sheets with the grid overlay.' },
    ],
    video: { src: 'video/soonda-mapping.mp4', poster: img('projects/soonda-lis/poster.jpg'), caption: 'Screen recording of the ArcMap workflow, from boundary to joined Massavi sheets.' },
    limits: ['Screens are taken from my own ArcMap session. Source records and exact location are not published.'],
  },
  {
    slug: 'kalash-tourism',
    index: '03',
    title: 'Kalash Valley Tourism Guide',
    short: 'Kalash Valley Tourism Guide',
    kind: 'Web GIS · Team project · Leaflet',
    cover: img('projects/kalash-tourism/attractions.jpg'),
    summary:
      'A web-based tourism guide for the Kalash Valley that puts attractions, hotels, food, festivals, emergency contacts and trip planning on one interactive map.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Leaflet.js', 'Data harmonisation', 'Web mapping'],
    links: [],
    facts: [
      ['Stack', 'HTML, CSS, JavaScript, Leaflet.js'],
      ['Focus', 'Cultural heritage and visitor information'],
      ['Data', 'Geographic and demographic data in one structure'],
      ['Screens', 'Taken from the project presentation'],
    ],
    role: [
      'Built the web interface with HTML, CSS and JavaScript.',
      'Plotted attractions, hotels, food spots and festivals on Leaflet maps.',
      'Harmonised geographic and demographic datasets into one centralised structure.',
    ],
    problem:
      'Visitor information for the Kalash Valley is scattered: where to stay, what to see, when the festivals happen and who to call in an emergency. Travellers have to piece it together before they leave.',
    approach:
      'Each need became a map-driven panel. A visitor picks a category, taps a marker and reads a short card with a photo and details, while a side panel handles tools like the cost estimator and the Kalasha phrase cards. The map stays the centre of every screen.',
    features: [
      ['Points of interest', 'Toggle attraction icons and read a short history for each.'],
      ['Hotels & stays', 'Locate lodges and guesthouses and open their details from the map.'],
      ['Local cuisine', 'Find traditional food spots and signature dishes.'],
      ['Cultural festivals', 'See where and when events such as Chilam Joshi take place.'],
      ['Emergency help', 'Quick-dial numbers and the location of nearby help.'],
      ['Kalasha Lingo', 'Flashcards with key greetings and phrases in the Kalasha language.'],
      ['Route from Lahore', 'A road-trip overview with distance and driving time.'],
      ['Cost estimator & weather', 'A trip budget by travel style, plus a forecast panel.'],
    ],
    gallery: [
      { src: img('projects/kalash-tourism/attractions.jpg'), alt: 'Attractions map with an information card for Rumbur Valley', caption: 'Points of interest with an information card.' },
      { src: img('projects/kalash-tourism/hotels.jpg'), alt: 'Hotels map with a resort information card', caption: 'Hotels and stays.' },
      { src: img('projects/kalash-tourism/cuisine.jpg'), alt: 'Local cuisine map with a restaurant card', caption: 'Local cuisine.' },
      { src: img('projects/kalash-tourism/festivals.jpg'), alt: 'Festival locations on the map with an event card', caption: 'Cultural festivals.' },
      { src: img('projects/kalash-tourism/emergency.jpg'), alt: 'Emergency panel with quick-dial numbers', caption: 'Emergency help.' },
      { src: img('projects/kalash-tourism/lingo.jpg'), alt: 'Kalasha language flashcard', caption: 'Kalasha Lingo flashcards.' },
      { src: img('projects/kalash-tourism/route-planner.jpg'), alt: 'Road trip planner from Lahore to Kalash Valley', caption: 'Route planner from Lahore.' },
      { src: img('projects/kalash-tourism/cost-calculator.jpg'), alt: 'Trip cost estimator', caption: 'Trip cost estimator.' },
      { src: img('projects/kalash-tourism/weather.jpg'), alt: 'Weather forecast panel beside the map', caption: 'Weather panel.' },
    ],
    limits: ['The images are interface screens from the project presentation. The weather and cost panels are shown as prototype interfaces.'],
  },
]

export const research = [
  {
    slug: 'urban-green-cover',
    index: '01',
    kind: 'Course paper · Remote sensing · Submitted 1 January 2026',
    status: 'Submitted academic paper (not peer reviewed)',
    title: 'Impact of Urbanization on Urban Green Cover',
    subtitle: 'A remote-sensing based study of Lahore, Pakistan',
    cover: img('research/urban-green-cover/distribution-map.jpg'),
    summary:
      'Compared Landsat imagery from about 2000 and 2024 in Google Earth Engine to measure how far Lahore has lost vegetation as built-up land expanded.',
    tags: ['Landsat', 'Google Earth Engine', 'NDVI', 'Change detection'],
    stats: [
      { value: 34, suffix: '%', label: 'vegetation lost, about 12,500 ha to 8,200 ha' },
      { value: 70, suffix: '%+', label: 'increase in built-up land, about 7,000 ha to 12,000 ha' },
      { value: 24, suffix: ' yrs', label: 'study window, about 2000 to 2024' },
    ],
    method: [
      ['Acquire', 'Landsat 5 TM (about 2000) and Landsat 8/9 OLI (about 2024) at 30 m, selected for similar seasons.'],
      ['Pre-process', 'Geometric correction, radiometric normalisation and cloud masking in Google Earth Engine.'],
      ['Index & classify', 'NDVI thresholding to separate vegetation from other cover, supported by NDBI and supervised classification.'],
      ['Detect change', 'Persistent, lost and gained vegetation between the two dates.'],
      ['Validate', 'Compared against high-resolution imagery, park records and earlier studies.'],
    ],
    decadal: [
      { year: '2000', veg: 12500, built: 7000 },
      { year: '2010', veg: 10000, built: 9000 },
      { year: '2024', veg: 8200, built: 12000 },
    ],
    findings: [
      'Most vegetation loss happened between 2000 and 2010 (about 2,500 ha), with a slower loss between 2010 and 2024 (about 1,800 ha).',
      'Loss is concentrated in the east and south of the city, and the remaining green patches are increasingly fragmented.',
      'Built-up area grew by more than 70% over the same period.',
    ],
    limitations: [
      '30 m resolution misses small green features such as street trees and pocket parks.',
      'Bare soil and stressed vegetation can be misclassified as non-vegetation.',
      'Scenes are matched by season but a seasonal bias can remain.',
      'Validation used reference imagery and records, not full field surveys.',
    ],
    gallery: [
      { src: img('research/urban-green-cover/study-area.jpg'), alt: 'Study area map of Lahore', caption: 'Study area: Lahore district.' },
      { src: img('research/urban-green-cover/gee-split-view.jpg'), alt: 'Google Earth Engine split view of green cover in 2000 and 2024', caption: 'Google Earth Engine split view, 2000 against 2024.' },
      { src: img('research/urban-green-cover/loss-zones.jpg'), alt: 'Vegetation and built-up classification map', caption: 'Vegetation and non-vegetation classification.' },
      { src: img('research/urban-green-cover/distribution-map.jpg'), alt: 'Green cover distribution in 2000 and 2024 with major loss areas', caption: 'Green-cover distribution and major loss areas.' },
      { src: img('research/urban-green-cover/fragmentation.jpg'), alt: 'Fragmented green patches across Lahore', caption: 'Fragmented patches across the city.' },
      { src: img('research/urban-green-cover/loss-severity.jpg'), alt: 'Vegetation loss severity map', caption: 'Vegetation loss severity.' },
      { src: img('research/urban-green-cover/trend-chart.jpg'), alt: 'Trend chart of vegetation decline and built-up increase', caption: 'Trend in vegetation and built-up area.' },
      { src: img('research/urban-green-cover/intervention-zones.jpg'), alt: 'Priority zones for protection and restoration', caption: 'Priority zones for intervention.' },
    ],
    compare: {
      before: img('research/urban-green-cover/landsat-2000.jpg'),
      after: img('research/urban-green-cover/landsat-2024.jpg'),
      caption: 'Landsat false-colour composites of Lahore: vegetation shows red, built-up land grey-blue. Drag to compare.',
    },
    pdf: 'documents/urbanization-research.pdf',
  },
  {
    slug: 'air-quality-punjab',
    index: '02',
    kind: 'Research proposal · Submitted 25 August 2025',
    status: 'Proposal only: no results have been produced',
    title: 'Pollutants and their Impacts on Air Quality of Punjab',
    subtitle: 'A proposed PM2.5 study of Punjab, 2010 to 2025',
    cover: null,
    summary:
      'A proposal for mapping how PM2.5 has changed across Punjab, what drives it, and who is exposed, combining satellite, ground and population data.',
    tags: ['PM2.5', 'Satellite AOD', 'Geographically Weighted Regression', 'Kriging'],
    stats: [
      { value: 15, suffix: ' yrs', label: 'proposed study period, 2010 to 2025' },
      { value: 5, suffix: '', label: 'research questions' },
      { value: 3, suffix: '', label: 'policy scenarios to compare' },
    ],
    questions: [
      'How has PM2.5 changed in space and time across Punjab?',
      'Which sources contribute most?',
      'How do seasonal effects such as crop-residue burning shape exposure?',
      'What is the population exposure and health impact?',
      'What would cleaner industry and agriculture change?',
    ],
    datasets: [
      'MODIS MAIAC aerosol optical depth', 'Ground-station PM2.5', 'NASA MERRA-2', 'CAMS reanalysis',
      'SEDAC GPW and WorldPop population', 'MODIS fire hotspots', 'Brick-kiln GIS inventories', 'WHO and GBD health data',
    ],
    flow: [
      ['Collect', 'Satellite AOD, ground PM2.5, reanalysis, fire and kiln data'],
      ['Fuse', 'Combine satellite and ground measurements into a continuous PM2.5 surface'],
      ['Model', 'Geographically Weighted Regression and kriging'],
      ['Trend', 'Theil-Sen and Mann-Kendall trend analysis'],
      ['Expose', 'Population exposure, GEMM health impact, WHO guideline comparison'],
      ['Scenarios', 'Stubble-burning ban, kiln upgrade, and both combined'],
    ],
    scenarios: [
      ['Stubble-burning ban', 'Remove crop-residue burning emissions.'],
      ['Brick-kiln upgrade', 'Move kilns to cleaner technology.'],
      ['Combined', 'Apply both interventions together.'],
    ],
    limitations: [
      '',
    ],
    gallery: [
      { src: img('research/air-quality/study-area.png'), alt: 'Study area map of Punjab', caption: 'Study area: Punjab Province' },
      { src: img('research/air-quality/methodology.png'), alt: 'methodology', caption: 'Methodology Flowchart' },
      { src: img('research/air-quality/pm2.5-comparison.png'), alt: 'pm2.5-comparison', caption: 'Comparison of PM2.5 levels; 1998-2017' },
      { src: img('research/air-quality/spatiotemporal-trends.png'), alt: 'spatiotemporal trends', caption: 'PM2.5 spatiotemporal trends across different areas and time periods' },
      { src: img('research/air-quality/results-for-punjab.png'), alt: 'results for punjab', caption: 'PM₂.₅ for Punjab from 2010 to 2022, derived from fused satellite and ground data'},
      { src: img('research/air-quality/future-air-pollutants.png'), alt: 'future air pollutants', caption: 'Illustration of the projected PM₂.₅ maps under BAU vs. scenarios for 2050' },
    ],
    pdf: 'documents/air-quality-research.pdf',
  },
]

export const experience = [
  {
    role: 'Freelance E-Commerce & SEO Specialist',
    org: 'Freelance · Remote',
    period: '',
    points: [
      'Managed, structured and uploaded product information across WordPress e-commerce sites so listings stayed accurate and consistent.',
      'Maintained clean product metadata, including author and publisher fields, for reliable retrieval and categorisation.',
      'Compressed large batches of product images to improve page speed and storage use.',
      'Researched competing stores and used AI-assisted content tools to standardise product descriptions.',
      'Improved site taxonomy and categorisation.',
    ],
  },
]

export const education = {
  degree: 'BS Geographical Information Systems',
  school: 'University of the Punjab, Lahore',
  period: '2022 – 2026',
  status: 'Completed',
  focus: ['Remote sensing', 'Spatial analysis', 'Land information systems', 'Programming fundamentals, Java and OOP', 'Data structures & algorithms', 'Technical writing and research methods'],
}

export const learning = {
  headline: 'Always building. Always learning.',
  text: 'Right now I am deepening the engineering side of the work: the parts that make data and software dependable at scale.',
  items: [
    ['Advanced JavaScript', 'Language internals, async patterns and testing.'],
    ['Backend development', 'Structuring APIs, authentication and error handling properly.'],
    ['SQL & database optimisation', 'Indexing, query plans and schema design.'],
    ['Data engineering fundamentals', 'Pipelines, orchestration and data quality.'],
    ['Modern software engineering', 'Version control habits, code review and deployment.'],
  ],
}

export const contact = {
  headline: "Let's build something meaningful.",
  text: 'I am open to roles in software development, data engineering, data analysis, database management and GIS development. The fastest way to reach me is e-mail or LinkedIn.',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]
