import React, { useState } from 'react';
import { 
  Folder, 
  FileCode2, 
  Database, 
  Layout, 
  Server, 
  Settings, 
  ShieldCheck, 
  FileText,
  FlaskConical,
  LayoutDashboard,
  ChevronRight,
  Code2
} from 'lucide-react';

// Data dictionary explaining the system architecture
const systemData = {
  overview: {
    id: 'overview',
    title: 'System Overview',
    icon: LayoutDashboard,
    type: 'concept',
    description: 'This Node.js application is a Yoga booking platform built with the Express.js framework. It follows the Model-View-Controller (MVC) architectural pattern, separating data (Model), presentation (View), and logic (Controller).',
    details: [
      { label: 'Architecture', text: 'Multi-Page Application (MPA) using Server-Side Rendering (SSR) mixed with JSON API routes.' },
      { label: 'Database', text: 'NeDB (a lightweight, file-based NoSQL database).' },
      { label: 'Templating', text: 'Mustache (logic-less HTML templates).' },
      { label: 'How a request works', text: '1. User clicks a link -> 2. Route catches it -> 3. Controller asks Model for data -> 4. Controller passes data to View -> 5. View generates HTML -> 6. User sees page.' }
    ]
  },
  index: {
    id: 'index',
    title: 'index.js',
    icon: FileCode2,
    type: 'file',
    description: 'The absolute starting point of the server application.',
    details: [
      { label: 'Purpose', text: 'It boots up the Express web server, configures global settings, and connects all the different parts of the app.' },
      { label: 'Key Actions', text: 'Sets up the Mustache view engine, adds middleware (like body parsing and fake authentication), connects the URL routes, and starts listening on a network port (e.g., 3000).' }
    ]
  },
  models: {
    id: 'models',
    title: '/models',
    icon: Database,
    type: 'folder',
    description: 'The "Model" in MVC. This folder is the Data Access Layer. It handles all direct interaction with the NeDB database.',
    files: [
      { name: '_db.js', desc: 'Initializes the NeDB database instances and loads them from disk.' },
      { name: 'courseModel.js', desc: 'Contains functions to create, find, and update Yoga Courses in the database.' },
      { name: 'sessionModel.js', desc: 'Handles database operations for specific time-slots (sessions) of a course.' },
      { name: 'bookingModel.js', desc: 'Manages user reservations (bookings) for courses or sessions.' },
      { name: 'userModel.js', desc: 'Manages user accounts.' }
    ]
  },
  controllers: {
    id: 'controllers',
    title: '/controllers',
    icon: Server,
    type: 'folder',
    description: 'The "Controller" in MVC. These files act as the traffic cops. They receive the user\'s request, gather data from the Models, and send it to the Views.',
    files: [
      { name: 'viewsController.js', desc: 'Handles requests for HTML pages (like the Home page or Course Details page). It gets data and calls res.render().' },
      { name: 'coursesListController.js', desc: 'Specifically handles gathering a list of courses to display on the courses page.' },
      { name: 'bookingController.js', desc: 'Manages incoming requests specifically related to making a booking.' }
    ]
  },
  views: {
    id: 'views',
    title: '/views',
    icon: Layout,
    type: 'folder',
    description: 'The "View" in MVC. This folder contains Mustache templates. These are essentially HTML files with placeholders (like {{title}}) that get filled with data by the Controllers.',
    files: [
      { name: 'home.mustache', desc: 'The template for the front landing page.' },
      { name: 'courses.mustache', desc: 'The template displaying the list of available courses.' },
      { name: 'partials/', desc: 'A subfolder for reusable UI chunks (e.g., header.mustache, footer.mustache).' },
      { name: 'error.mustache', desc: 'The template shown when something goes wrong.' }
    ]
  },
  routes: {
    id: 'routes',
    title: '/routes',
    icon: Code2,
    type: 'folder',
    description: 'The maps of the application. Routes map a specific URL (like "/courses/123") to a specific Controller function.',
    files: [
      { name: 'views.js', desc: 'Maps URLs to the controllers that render HTML pages (e.g., router.get("/", homePage)).' },
      { name: 'courses.js', desc: 'API routes for courses (returns raw JSON data instead of HTML).' },
      { name: 'sessions.js', desc: 'API routes for managing sessions.' },
      { name: 'bookings.js', desc: 'API routes for handling bookings via JSON.' }
    ]
  },
  services: {
    id: 'services',
    title: '/services',
    icon: Settings,
    type: 'folder',
    description: 'Contains complex business logic that is too complicated for standard Controllers. It keeps controllers lean and readable.',
    files: [
      { name: 'bookingService.js', desc: 'The brains of the booking system. It handles complex rules: checking class capacity, deciding if someone gets waitlisted, and enforcing drop-in rules.' }
    ]
  },
  middlewares: {
    id: 'middlewares',
    title: '/middlewares',
    icon: ShieldCheck,
    type: 'folder',
    description: 'Functions that intercept an incoming request before it reaches the Controller. Used for security, validation, or modifying the request.',
    files: [
      { name: 'demoUser.js', desc: 'A temporary script that creates a fake "logged-in" user (Fiona) and attaches it to every request to bypass real authentication.' }
    ]
  },
  tests: {
    id: 'tests',
    title: '/tests',
    icon: FlaskConical,
    type: 'folder',
    description: 'Contains automated testing scripts (using Jest and Supertest) to ensure the code works as expected and prevents future bugs.',
    files: [
      { name: 'routes.api.test.js', desc: 'Simulates web requests to the API to ensure it returns the correct JSON data.' },
      { name: 'booking.test.js', desc: 'Tests the complex business logic in the booking service.' },
      { name: 'routes.ssr.test.js', desc: 'Tests that the HTML pages load without crashing.' }
    ]
  },
  public: {
    id: 'public',
    title: '/public',
    icon: FileText,
    type: 'folder',
    description: 'A folder for static assets that are sent directly to the user\'s browser without being processed by Node.js.',
    files: [
      { name: 'styles.css', desc: 'The visual styling rules for the application.' }
    ]
  },
  db: {
    id: 'db',
    title: '/db',
    icon: Database,
    type: 'folder',
    description: 'The physical location where NeDB saves its data. Because NeDB is an embedded database, it just writes JSON strings to text files in this folder.',
    files: [
      { name: 'users.db', desc: 'Text file storing user data.' },
      { name: 'sessions.db', desc: 'Text file storing session data.' }
    ]
  }
};

const navItems = [
  'overview',
  'index',
  'models',
  'controllers',
  'views',
  'routes',
  'services',
  'middlewares',
  'tests',
  'public',
  'db'
];

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const activeData = systemData[activeTab];

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800 font-sans">
      
      {/* Sidebar Navigation */}
      <div className="w-64 bg-slate-900 text-slate-300 flex flex-col shadow-xl z-10">
        <div className="p-6 bg-slate-950 border-b border-slate-800">
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <LayoutDashboard size={24} className="text-blue-400" />
            System Viewer
          </h1>
          <p className="text-xs text-slate-500 mt-1">Yoga Booking App</p>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            {navItems.map((key) => {
              const item = systemData[key];
              const Icon = item.icon;
              const isActive = activeTab === key;
              
              return (
                <li key={key}>
                  <button
                    onClick={() => setActiveTab(key)}
                    className={`w-full text-left px-6 py-3 flex items-center gap-3 transition-colors duration-150
                      ${isActive 
                        ? 'bg-blue-600/10 text-blue-400 border-r-4 border-blue-500' 
                        : 'hover:bg-slate-800 hover:text-white'}`}
                  >
                    <Icon size={18} />
                    <span className="font-medium text-sm">{item.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-6 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
            <activeData.icon size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{activeData.title}</h2>
            <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold mt-1">
              {activeData.type === 'folder' ? 'Directory' : activeData.type === 'file' ? 'Core File' : 'Concept'}
            </p>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto p-8 bg-gray-50">
          <div className="max-w-4xl mx-auto space-y-8">
            
            {/* Description Card */}
            <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-800 mb-3 border-b pb-2">What does this do?</h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {activeData.description}
              </p>
            </section>

            {/* Render Details (for Overview / index.js) */}
            {activeData.details && (
              <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Key Concepts</h3>
                <div className="space-y-4">
                  {activeData.details.map((detail, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row gap-2 sm:gap-6 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <span className="font-bold text-blue-700 sm:w-1/4 shrink-0">{detail.label}</span>
                      <span className="text-gray-700">{detail.text}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Render Files (for Folders) */}
            {activeData.files && (
              <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">Contents</h3>
                <div className="grid grid-cols-1 gap-3">
                  {activeData.files.map((file, idx) => (
                    <div key={idx} className="flex items-start gap-4 p-4 border border-gray-100 rounded-lg hover:border-blue-200 hover:bg-blue-50/50 transition-all group">
                      <FileCode2 className="text-gray-400 group-hover:text-blue-500 mt-1 shrink-0" size={20} />
                      <div>
                        <h4 className="font-semibold text-gray-900 font-mono text-sm">{file.name}</h4>
                        <p className="text-gray-600 text-sm mt-1">{file.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
            
          </div>
        </main>
      </div>

    </div>
  );
}