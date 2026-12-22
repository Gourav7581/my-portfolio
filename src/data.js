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

const existing = [
 {featured:true,screenshot:'/projects/exploreplace.webp',stack:['React','Node.js','MongoDB'],name:'ExplorePlace',type:'Full-Stack Travel Discovery Platform',description:'Discover attractions, hotels, cafes and restaurants across Indian cities.',tech:['React','React Router','Axios','React Bootstrap','React Select','Framer Motion','Lucide','React Icons','Three.js','OpenStreetMap','React Three Fiber','Node.js','Express','MongoDB','Mongoose'],features:['State/city search','Nearby recommendations','Maps integration','Place discovery','Detail pages','Admin data management','Geographic API integration','Responsive UI'],url:'https://best-locations-finder-1.onrender.com/',github:'',kind:'travel'},
 {name:'Gourav Music Studio',type:'Full-Stack Music Streaming Platform',description:'Browse the music library, play tracks and organize personal playlists.',tech:['React','Node.js','Express','MongoDB','JWT','Bootstrap'],features:['Authentication','Music library','Audio player','Personal playlists','Media uploads','Protected user data','Responsive interface'],url:'https://gourav-music-studio-1.onrender.com/',github:'',kind:'music'},
 {name:'NILE Hospitality Careers Portal',type:'Recruitment & Careers Platform',description:'Filter open roles, review job listings and submit an application with a resume.',tech:['React 19','JavaScript','Bootstrap','Axios'],features:['Live vacancies','Job filtering','Pagination','Resume upload','Application submission','Responsive recruitment workflow','Career pages'],url:'https://nile-job-portal.onrender.com/',github:'',kind:'careers'},
 {name:'ShopNest',type:'Modern React e-commerce storefront',tech:['React','React Router','Context API','Axios','DummyJSON'],features:['Product catalog','Search, filtering and sorting','Cart','Local storage persistence','Responsive design'],url:'https://ecommerce-store-msrd.onrender.com/',github:'',kind:'shop'},
 {name:'CodeBuddy',type:'Full-stack digital services portal',tech:['React','Node.js','Express','MongoDB','JWT','bcrypt'],features:['Authentication','Registration, login and logout','Password reset','User data','REST API'],url:'https://service-portal-1-r55e.onrender.com/',github:'',kind:'code'},
 {name:'Ticket Tracker',type:'Full-stack ticket management system',tech:['React','Node.js','Express','MongoDB','JWT'],features:['Registration/login','Protected APIs','Ticket CRUD','Status and priority','User ownership'],github:'',kind:'tickets'},
 {name:'PB Spotify',type:'Browser-based music player inspired by Spotify',tech:['HTML','CSS','JavaScript','Audio API'],features:['Album cards','Dynamic songs','Playback controls','Seek and volume','Auto-next','Responsive UI'],url:'https://spotify-clone-1leb.onrender.com/',github:'',kind:'spotify'}
];
const fromCatalog = (kind, name) => {
  const project = existing.find(item => item.kind === kind);
  return {...project, name: name || project.name};
};

export const projects = [
  {name:'HotelOps Web ERP', featured:true, type:'Hospitality operations', tech:['React.js','REST APIs'],
    description:'Hotel teams manage approvals, notifications and access controls across approximately 50 hotels.',
    features:['Approval workflows','Notifications','PDF functionality','Access controls']},
  {name:'HotelOps Mobile App', featured:true, type:'Android and iOS', description:'HotelOps for Android and iOS, built with React Native.', tech:['React Native'],
    features:['Android and iOS development','Google Play Console and Apple TestFlight']},
  fromCatalog('careers','Nile Job Portal'),
  fromCatalog('travel'),
  fromCatalog('music'),
  fromCatalog('tickets'),
  fromCatalog('code','CodeBuddy Service Portal'),
  fromCatalog('shop','ShopNest E-commerce'),
  {name:'Shree Nath Clothes'},
  {name:'Chanchal Portfolio'},
  {name:'Noir Brew – Coffee Website', type:'Coffee website'},
  fromCatalog('spotify','Spotify Clone'),
  {name:'Netflix Clone'},
  {name:'My Portfolio', tech:['React.js','Vite'], features:['Recruiter quick view','Scene videos for desktop and mobile']},
].map(project => ({
  ...project,
  category: ['HotelOps Web ERP','HotelOps Mobile App','Nile Job Portal'].includes(project.name) ? 'Company' : 'Personal',
}));

export const education = [
  {degree:'MCA', title:'Master of Computer Applications', school:'Janardan Rai Nagar Rajasthan Vidyapeeth, Udaipur', date:'Completed July 2026'},
  {degree:'BCA', title:'Bachelor of Computer Applications', school:'Engineering College, Bikaner', date:'Completed 2024'},
];
