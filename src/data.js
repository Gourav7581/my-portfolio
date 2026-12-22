export const navigation = ['About','Education','Experience','Projects','Skills','Resume','Contact'];

export const skills = Object.entries({
  Frontend: 'HTML5, CSS3, JavaScript, React.js, React Router, Context API, Bootstrap, jQuery, Responsive Web Design',
  Mobile: 'React Native, React Navigation, Android SDK, iOS Development, Push Notifications, Google Play Console, Apple TestFlight',
  Backend: 'Node.js, Express.js, REST APIs, JWT Authentication, bcrypt, Multer, RabbitMQ',
  Database: 'MongoDB, Mongoose, MySQL, PostgreSQL, Neon',
  Tools: 'Microsoft Azure, Docker, Git, GitHub, Postman, Thunder Client, Vite, npm, Render',
  Other: 'C++, API Integration, Debugging, Error Handling, PDF Generation, Role-Based Access Control, Agile Development',
}).map(([title, list]) => ({title, items: list.split(', ')}));

export const experience = [
  {
    company: 'Nile Hospitalities', role: 'React & React Native Developer',
    date: 'February 14, 2025 – Present',
    items: [
      'Develop HotelOps ERP for the web and build React Native applications for Android and iOS.',
      'Implement approval workflows, notifications, PDF functionality and access controls.',
      'Work with REST APIs, PostgreSQL, Neon, RabbitMQ, Docker and Azure.',
      'Support mobile releases through Google Play Console and Apple TestFlight.',
    ],
  },
  {
    company: 'Keen Infotect', role: 'React Developer Intern', date: 'August 2024 – January 2025',
    items: ['Built responsive React interfaces with reusable components and state management.',
      'Integrated REST APIs, debugged issues and tested React applications.'],
  },
];

const gh = repo => 'https://github.com/Gourav7581/'+repo;

export const projects = [
  {name:'HotelOps Web ERP', featured:true, category:'Company', type:'Hospitality operations', tech:['React.js','REST APIs'],
    description:'Hotel teams manage approvals, notifications and access controls across approximately 50 hotels.',
    features:['Approval workflows','Notifications','PDF functionality','Access controls']},
  {name:'HotelOps Mobile App', featured:true, category:'Company', type:'Android and iOS', tech:['React Native'],
    description:'HotelOps for Android and iOS, built with React Native.',
    features:['Android and iOS development','Google Play Console and Apple TestFlight']},
  {name:'ExplorePlace', featured:true, category:'Personal', type:'Full-Stack Travel Discovery Platform', screenshot:'/projects/exploreplace.webp',
    description:'Discover attractions, stays, cafes and restaurants across Indian cities.',
    stack:['React','Node.js','MongoDB'], tech:['React','Three.js','React Three Fiber','Node.js','Express','MongoDB','OpenStreetMap'],
    features:['State and city search','3D relief map of India','Location-checked place photos','Place detail pages'],
    url:'https://best-locations-finder-1.onrender.com/', github:gh('best-locations-finder')},
  {name:'Noir Brew – Coffee Website', category:'Personal', type:'Specialty coffee website',
    description:'A scroll-animated coffee shop site with menu, brewing process and visit details.',
    tech:['React','GSAP'],
    features:['Scroll animations','Signature menu','Bean-to-cup process','Motion pause control'],
    url:'https://noir-brew-eight.vercel.app/', github:gh('noir-brew')},
  {name:'Shree Nath Clothes', category:'Personal', type:'Devotional clothing store',
    description:'Shop poshak, mukut and shringar sets for Laddu Gopal by category.',
    tech:['React','Vite','React Router','GSAP','Three.js'],
    features:['Shop by category','Featured products with discounts','Cart','Festival collection'],
    url:'https://shop-ecommerce-project.onrender.com/', github:gh('shop-ecommerce-project')},
  {name:'Chanchal Portfolio', category:'Personal', type:'Artist portfolio',
    description:'Artwork, awards and contact details for a visual artist, with an interactive 3D carousel.',
    tech:['React','Three.js','React Three Fiber','Webpack'],
    features:['3D featured artwork carousel','Art gallery','Awards section','Contact details'],
    url:'https://chanchal-portfolio-seven.vercel.app/', github:gh('chanchal-portfolio')},
  {name:'Nile Job Portal', category:'Company', type:'Recruitment & Careers Platform',
    description:'Filter open roles, review job listings and submit an application with a resume.',
    tech:['React 19','Bootstrap','Axios','REST API'],
    features:['Live vacancies from REST API','Department and hotel filters','Paginated job listings','Resume upload','Career pages'],
    url:'https://nile-job-portal.onrender.com/', github:gh('nile-job-portal')},
  {name:'ShopNest E-commerce', category:'Personal', type:'React e-commerce storefront',
    description:'Browse products, search and filter, and keep a cart that survives page refreshes.',
    tech:['React','React Router','Context API','Axios'],
    features:['API-powered product catalog','Search, filtering and sorting','Cart with local storage','Responsive design'],
    url:'https://ecommerce-store-msrd.onrender.com/', github:gh('ecommerce-store')},
  {name:'Spotify Clone', category:'Personal', type:'Browser-based music player',
    description:'Play albums with seek, volume and auto-next, built without frameworks.',
    tech:['HTML','CSS','JavaScript','Audio API'],
    features:['Dynamic album cards','Playback controls','Seek and volume','Auto-next','Responsive UI'],
    url:'https://spotify-clone-1leb.onrender.com/', github:gh('spotify-clone')},
];

export const education = [
  {degree:'MCA', title:'Master of Computer Applications', school:'Janardan Rai Nagar Rajasthan Vidyapeeth, Udaipur', date:'Completed July 2026'},
  {degree:'BCA', title:'Bachelor of Computer Applications', school:'Engineering College, Bikaner', date:'Completed 2024'},
];
