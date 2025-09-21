import { Download, ExternalLink, Mail, Github, Linkedin } from "lucide-react"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-mono">
      {/* Header */}
      <header className="border-b-4 border-green-400 p-4 md:p-6">
        <div className="max-w-6xl mx-auto">
          <div className="border-2 border-white p-3 md:p-4 mb-4">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">MWANGI CHIIRA</h1>
            <p className="text-base md:text-xl text-green-400">SOFTWARE ENGINEER / GEN AI</p>
          </div>
          <nav className="flex flex-col sm:flex-row gap-3 md:gap-6">
            <a
              href="#about"
              className="border-2 border-white px-3 py-2 md:px-4 md:py-2 hover:bg-white hover:text-black transition-none text-center text-sm md:text-base"
            >
              [ABOUT]
            </a>
            <a
              href="#projects"
              className="border-2 border-white px-3 py-2 md:px-4 md:py-2 hover:bg-white hover:text-black transition-none text-center text-sm md:text-base"
            >
              [PROJECTS]
            </a>
            <a
              href="#resume"
              className="border-2 border-white px-3 py-2 md:px-4 md:py-2 hover:bg-white hover:text-black transition-none text-center text-sm md:text-base"
            >
              [RESUME]
            </a>
            <a
              href="#contact"
              className="border-2 border-white px-3 py-2 md:px-4 md:py-2 hover:bg-white hover:text-black transition-none text-center text-sm md:text-base"
            >
              [CONTACT]
            </a>
          </nav>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="border-b-4 border-green-400 p-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 border-b-2 border-white pb-2">ABOUT_ME.TXT</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="border-2 border-white p-6">
              <h3 className="text-xl font-bold mb-4 text-green-400">DESCRIPTION:</h3>
              <p className="mb-4 leading-relaxed">
                I’m a software engineer currently exploring the world of Artificial Intelligence. I’m diving into
                machine learning, data processing, and the ethical design of intelligent systems—driven by curiosity and
                the belief that AI can be used to solve real problems in meaningful ways.
              </p>
              <p className="mb-4 leading-relaxed">
                Specialized in distributed systems, API design, and database optimization. I solve problems with minimal
                dependencies and maximum efficiency.
              </p>
              <h3 className="text-xl font-bold mb-4 text-green-400 mt-6">PHILOSOPHY:</h3>
              <p className="leading-relaxed">
                "The best code is code that doesn't need to exist. The second best is code that's so simple it obviously
                has no bugs."
              </p>
            </div>
            <div className="border-2 border-white p-6">
              <h3 className="text-xl font-bold mb-4 text-green-400">SKILLS.JSON:</h3>
              <pre className="text-sm leading-relaxed">
                {`{
  "languages": [
    "Python", "Go", "JavaScript", 
    "TypeScript", "Rust", "SQL"
  ],
  "frameworks": [
    "FastAPI", "Django", "Node.js",
    "React", "Next.js"
  ],
  "databases": [
    "PostgreSQL", "Redis", "MongoDB",
    "Elasticsearch"
  ],
  "infrastructure": [
    "Docker", "Kubernetes", "AWS",
    "Terraform", "CI/CD"
  ],
  "tools": [
    "Git", "Linux", "Vim", "tmux"
  ]
}`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="border-b-4 border-green-400 p-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 border-b-2 border-white pb-2">PROJECTS.DIR</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Project 1 */}
            <div className="border-2 border-white">
              <div className="border-b-2 border-white p-4 bg-green-400 text-black">
                <h3 className="text-xl font-bold">EMOTIONS_CAPTCHA_SYSTEM</h3>
              </div>
              <div className="p-6">
                <img
                  src="/emotion-recognition-captcha-system-interface.jpg"
                  alt="Emotions CAPTCHA System Interface"
                  className="w-full h-48 object-cover border-2 border-white mb-4"
                />
                <p className="mb-4">
                  Advanced CAPTCHA system using emotion recognition technology. Combines computer vision and machine
                  learning to create a more human-friendly verification system.
                </p>
                <div className="mb-4">
                  <span className="text-green-400 font-bold">STACK:</span>
                  <code className="ml-2">TypeScript, Python, JavaScript, CNNs, OpenCV</code>
                </div>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/shiramwangi/CAPTCHA_System"
                    className="border-2 border-white px-3 py-1 hover:bg-white hover:text-black flex items-center gap-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={16} />
                    CODE
                  </a>
                  <a
                    href="https://captcha-system-six.vercel.app/"
                    className="border-2 border-white px-3 py-1 hover:bg-white hover:text-black flex items-center gap-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} />
                    DEMO
                  </a>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="border-2 border-white">
              <div className="border-b-2 border-white p-4 bg-green-400 text-black">
                <h3 className="text-xl font-bold">SARA_AI</h3>
              </div>
              <div className="p-6">
                <img
                  src="/ai-assistant-dashboard.png"
                  alt="SARA AI Assistant Interface"
                  className="w-full h-48 object-cover border-2 border-white mb-4"
                />
                <p className="mb-4">
                  Intelligent AI assistant system designed to help users with various tasks. Built with modern AI
                  technologies and natural language processing capabilities.
                </p>
                <div className="mb-4">
                  <span className="text-green-400 font-bold">STACK:</span>
                  <code className="ml-2">AI/ML, Natural Language Processing</code>
                </div>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/shiramwangi/sara"
                    className="border-2 border-white px-3 py-1 hover:bg-white hover:text-black flex items-center gap-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={16} />
                    CODE
                  </a>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="border-2 border-white">
              <div className="border-b-2 border-white p-4 bg-green-400 text-black">
                <h3 className="text-xl font-bold">3D_MODEL_EVENTSCAPE</h3>
              </div>
              <div className="p-6">
                <img
                  src="/3d-event-visualization-platform-interface.jpg"
                  alt="3D Model Eventscape Platform"
                  className="w-full h-48 object-cover border-2 border-white mb-4"
                />
                <p className="mb-4">
                  Immersive 3D event visualization platform that transforms event planning and management through
                  interactive 3D modeling and spatial design tools.
                </p>
                <div className="mb-4">
                  <span className="text-green-400 font-bold">STACK:</span>
                  <code className="ml-2">3D Graphics, WebGL, Event Management</code>
                </div>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/ismahaneyy/EVENTSCAPE"
                    className="border-2 border-white px-3 py-1 hover:bg-white hover:text-black flex items-center gap-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={16} />
                    CODE
                  </a>
                  <a
                    href="https://3-design-eventscape.vercel.app/"
                    className="border-2 border-white px-3 py-1 hover:bg-white hover:text-black flex items-center gap-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} />
                    DEMO
                  </a>
                </div>
              </div>
            </div>

            {/* Project 4 */}
            <div className="border-2 border-white">
              <div className="border-b-2 border-white p-4 bg-green-400 text-black">
                <h3 className="text-xl font-bold">MULTIPLAYER_CHATROOM.GPT5</h3>
              </div>
              <div className="p-6">
                <img
                  src="/multiplayer-chat-room-interface-with-ai-integratio.jpg"
                  alt="Multiplayer Chatroom with GPT5"
                  className="w-full h-48 object-cover border-2 border-white mb-4"
                />
                <p className="mb-4">
                  Real-time multiplayer chatroom enhanced with GPT-5 AI capabilities. Features hotel management
                  integration and intelligent conversation assistance.
                </p>
                <div className="mb-4">
                  <span className="text-green-400 font-bold">STACK:</span>
                  <code className="ml-2">Real-time Communication, GPT-5, Hotel Management</code>
                </div>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/shiramwangi/MyHotel_multiplayer-chatroom.GPT5"
                    className="border-2 border-white px-3 py-1 hover:bg-white hover:text-black flex items-center gap-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={16} />
                    CODE
                  </a>
                  <a
                    href="https://my-hotel-multiplayer-chatroom-gpt-5.vercel.app/"
                    className="border-2 border-white px-3 py-1 hover:bg-white hover:text-black flex items-center gap-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} />
                    DEMO
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="border-b-4 border-green-400 p-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 border-b-2 border-white pb-2">RESUME.PDF</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 border-2 border-white p-6">
              <h3 className="text-xl font-bold mb-4 text-green-400">EXPERIENCE:</h3>

              <div className="mb-6">
                <h4 className="font-bold">SOFTWARE ENGINEER ATTACHE`</h4>
                <p className="text-green-400">Flag 42 | MAY 2025 - SEP 2025</p>
                <ul className="mt-2 space-y-1">
                  <li>• Built modular Android components and integrating telco APIs</li>
                  <li>• Reduced API response time by 60% through optimization</li>
                  <li>• Translated client requirements into working features using Git and Agile-inspired workflows.</li>
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="font-bold">SOFTWARE ENGINEER</h4>
                <p className="text-green-400">Africa's Talking | APR 2024 - AUG 2024</p>
                <ul className="mt-2 space-y-1">
                  <li>• Designed and implemented REST APIs for mobile applications</li>
                  <li>• Reduced user drop-off during low-connectivity flows</li>
                  <li>• Implemented CI/CD pipeline reducing deployment time by 80%</li>
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="font-bold">FREELANCE UI/FULLSTACK WEB DEVELOPER</h4>
                <p className="text-green-400">Remote | JAN 2024 - JUN 2024</p>
                <ul className="mt-2 space-y-1">
                  <li>• Developed web applications using Python and JavaScript</li>
                  <li>• Maintained and optimized database queries</li>
                  <li>• Collaborated with frontend team to design wireframes and designs.</li>
                </ul>
              </div>
            </div>

            <div className="border-2 border-white p-6">
              <h3 className="text-xl font-bold mb-4 text-green-400">EDUCATION:</h3>
              <div className="mb-4">
                <h4 className="font-bold">BSc BUSINESS &amp; INFORMATION TECHNOLOGY</h4>
                <p className="text-green-400">Riara University | 2027</p>
              </div>

              <h3 className="text-xl font-bold mb-4 text-green-400 mt-6">CERTIFICATIONS:</h3>
              <ul className="space-y-2">
                <li>• Cisco Certified Network Associate (CCNA)</li>
                <li>• CS50’s Introduction to Computer Science (Harvar Certified Associate</li>
              </ul>

              <div className="mt-8">
                <a
                  href="/CHIIRA B. MWANGI resume.pdf"
                  download="CHIIRA B. MWANGI resume.pdf"
                  className="border-2 border-green-400 bg-green-400 text-black px-4 py-2 hover:bg-black hover:text-green-400 flex items-center gap-2 justify-center"
                >
                  <Download size={16} />
                  DOWNLOAD_RESUME.PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="p-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 border-b-2 border-white pb-2">CONTACT.SH</h2>
          <div className="border-2 border-white p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <Mail size={48} className="mx-auto mb-4 text-green-400" />
                <h3 className="font-bold mb-2">EMAIL</h3>
                <a
                  href="mailto:mrchiiramwangi@gmail.com"
                  className="border-2 border-white px-4 py-2 hover:bg-white hover:text-black inline-block"
                >
                  mrchiiramwangi@gmail.com
                </a>
              </div>

              <div className="text-center">
                <Github size={48} className="mx-auto mb-4 text-green-400" />
                <h3 className="font-bold mb-2">GITHUB</h3>
                <a
                  href="https://github.com/shiramwangi"
                  className="border-2 border-white px-4 py-2 hover:bg-white hover:text-black inline-block"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/shiramwangi
                </a>
              </div>

              <div className="text-center">
                <Linkedin size={48} className="mx-auto mb-4 text-green-400" />
                <h3 className="font-bold mb-2">LINKEDIN</h3>
                <a
                  href="https://www.linkedin.com/in/chiira-mwangi/"
                  className="border-2 border-white px-4 py-2 hover:bg-white hover:text-black inline-block"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/in/chiira-mwangi
                </a>
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-green-400 font-bold">$ echo "Let's build something that works."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-4 border-green-400 p-6 text-center">
        <p className="text-green-400">© 2024 CHIIRA | BUILT WITH ZERO FLUFF | FUNCTION &gt; FORM</p>
      </footer>
    </div>
  )
}
