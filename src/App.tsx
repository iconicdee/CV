import {useState,useEffect,useRef} from 'react';


function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about');

  const aboutRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const educationRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const interestRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        { id: 'about', ref: aboutRef },
        { id: 'experience', ref: experienceRef },
        { id: 'education', ref: educationRef },
        { id: 'skills', ref: skillsRef },
        { id: 'interest', ref: interestRef },
      ];

      const scrollPosition = window.scrollY + 100; // Offset for nav height

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i].ref.current;
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className='flex flex-col min-h-screen relative font-poppins lg:flex-row'>
        <nav className="fixed top-0 right-0 left-0  lg:top-auto lg:right-auto lg:left-auto lg:basis-1/3 lg:h-[2500px] lg:w-[350px] lg:flex lg:flex-col">
          <div className='bg-gold-500 text-white flex flex-col space-y-5 p-5 h-full'>
            <div className="flex  justify-between items-center">
              <h1 className='text-2xl font-bold '>Aina David</h1>
              
              <div className='lg:hidden'>
                <button onClick={()=>setIsOpen(!isOpen)} className='border-2  px-2 rounded-md border-slate-300 hover:border-white flex-1'>
                    <svg
                      className="w-6 h-6 min500:w-9 min500:h-9"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {isOpen ? (
                        // X icon
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      ) : (
                        // Hamburger icon
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 6h16M4 12h16M4 18h16"
                        />
                      )}
                    </svg>
                </button>
              </div>
            </div>
            <div className={`flex flex-col ${isOpen ? 'block' : 'hidden ' } text-slate-200 space-y-5 lg:flex` }>
              <a  className='hover:text-white font-semibold text-xl' 
              onClick={() => {
                aboutRef.current?.scrollIntoView({ behavior: 'smooth' });
                setActiveSection('about')}}
              >ABOUT</a>
              <a className='hover:text-white font-semibold text-xl' onClick={() =>{
                experienceRef.current?.scrollIntoView({ behavior: 'smooth' });
                setActiveSection('experience')}}
                >EXPERIENCE</a>
              <a className='hover:text-white font-semibold text-xl' onClick={()=>{
                educationRef.current?.scrollIntoView({ behavior: 'smooth' });
                setActiveSection('education')}}
                >EDUCATION</a>
              <a className='hover:text-white font-semibold text-xl'  onClick={() =>{
                skillsRef.current?.scrollIntoView({ behavior: 'smooth' });
                setActiveSection('skills')}}
                >SKILLS</a>
              <a className='hover:text-white font-semibold text-xl ' onClick={() => {
                interestRef.current?.scrollIntoView({ behavior: 'smooth' });
                setActiveSection('interest')}}
                >INTERESTS</a>
                <a
                  href="/cv.pdf"
                  download
                  className="hover:text-white font-semibold text-xl"
                  aria-label="Download CV"
                >
                  DOWNLOAD CV
                </a>
            </div>
          </div>
        
        </nav>
        <div className='flex-col h-full main pl-8 divide-y-2 divide-grey-800 lg:basis-2/3 lg:ml-[400px]'>
           <div ref={aboutRef} id='about' className='flex flex-col  mt-[150px]  '>
              <div className='flex-col flex-wrap min-w-[300px]'>
                <h1 className='text-[39px] font-bold text-black'>Aina <span className='text-gold-500'>David</span></h1>
                <div className="flex-col text-md text-wrap space-x text-black-500 font-bold mt-2 wrap tracking-tight min500:flex min500:flex-row ">
                  <div className=''>
                    No 12, Ajibose Street, Ajerogun, off Powerline Field, Iyana-Ilogbo, Ogun State, Nigeria
                  </div>
                  <div className=''>
                    <span className="mx-1 text-gray-400 hidden min500:inline">•</span>
                    +234 808 378 0997
                  </div>
                  <div className=''>
                    <span className="mx-1 text-gray-400 hidden min500:inline">•</span>
                    <a href="mailto:giftdavid855@gmail.com" className="text-gold-500 hover:underline">giftdavid@gmail.com</a>
                </div>
              </div>
              <p className='mt-10 text-md font-semibold text-black-500 '>I am experienced in leveraging my background in Electronics and Computer Engineering, alongside my growing expertise in web development, to deliver innovative, user-focused solutions in both technical and creative projects. I am committed to continuous learning, problem-solving, and applying my skills in a dynamic environment where I can contribute to impactful results and professional growth</p>
              </div>
             <div className="mt-9 text-[60px] space-x-2 mb-16 social-links  min500:space-x-8  min500:flex-row" aria-label="Social media links">
                <a
                  href="https://www.linkedin.com/in/aina-david-webdev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-black-600 hover:text-gold-500 "
                >
                  <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
                  <span className="sr-only">LinkedIn</span>
                </a>
                <a
                  href="https://github.com/iconicdee"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="text-black-600  hover:text-gold-500"
                >
                  <i className="fa-brands fa-github" aria-hidden="true"></i>
                  <span className="sr-only">GitHub</span>
                </a>
                <a
                  href="https://x.com/iconicdeeh"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className=" hover:text-gold-500"
                >
                  <i className="fa-brands fa-twitter" aria-hidden="true"></i>
                  <span className="sr-only">Twitter</span>
                </a>
                <a
                  href="https://facebook.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-black-600 hover:text-gold-500"
                >
                  <i className="fa-brands fa-facebook " aria-hidden="true"></i>
                  <span className="sr-only">Facebook</span>
                </a>
                <a
                  href="https://codepen.io/Aina-David"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CodePen"
                  className="text-black-600 hover:text-gold-500"
                >
                  <i className="fa-brands fa-codepen" aria-hidden="true"></i>
                  <span className="sr-only">CodePen</span>
                </a>
              </div>
            </div>
            <div ref={experienceRef} id='experience' className='pt-20'>
              <h1 className='text-black text-3xl font-bold'>EXPERIENCE</h1>
                <div className='mt-9 flex flex-col sm:flex-row sm:justify-between  w-full'>
                  <div className='sm:w-[700px]'>
                      <h2 className='font-semibold text-xl'>STUDENT(WEB DEVELOPMENT)</h2>
                    <h3 className='font-semibold text-xl text-black-500' >FRONTEND MASTERS</h3>
                    <p className='mt-4 text-black-500 font-bold'>Learning and applying HTML, CSS, JavaScript, React, TypeScript with Tailwind and frontend design principles.Building and improving responsive, user-friendly web projects.</p>
                  </div>
                  
                  <p className='text-gold-500 mt-7 text-lg mb-8 w-[300px] flex-end sm:mt-0'>August 2024-Present</p>
                </div>
                <div className='mt-9 flex flex-col sm:flex-row sm:justify-between  w-full'>
                  <div className='sm:w-[700px]'>
                      <h2 className='font-semibold text-xl'>Executive Assistant</h2>
                    <h3 className='font-semibold text-xl text-black-500'>IFLO SHIPPING</h3>
                    <p className='mt-4 text-black-500 font-bold'>Created, reviewed, and got approval for digital content.Scheduled and published social media posts.Handled customer inquiries with professionalism.Prepared and submitted weekly performance reports.</p>
                  </div>
                  
                  <p className='text-gold-500 mt-7 text-lg mb-8 w-[300px] flex-end sm:mt-0'>JAN 2025</p>
                </div>

            </div>
            <div ref={educationRef} id='education'  className='pt-20 mt-9 flex flex-col sm:flex-row sm:justify-between  w-full'>
              <div className='sm:basis-2/3'>
                  <h1 className='text-black text-3xl font-bold '>EDUCATION</h1>
                <h2 className='text-black text-xl mt-7 font-bold'>LAGOS STATE UNIVERSITY</h2>
                <h2 className='font-semibold text-xl text-black-500'>BACHELOR OF SCIENCE</h2>
                <p className='mt-4 text-black-500 font-bold'>Electronics and Computer Engineering </p>
                <p className=' text-black-500 font-bold'>GPA: 4.25</p>
              </div>
              
              <p className='text-gold-500 mt-7 text-lg mb-8 sm:m-0 sm:w-[250px] sm:-pl-0' >JAN 2019 - OCTOBER 2024</p>
            </div>
            <div ref={skillsRef} id='skills' className='pt-20'>
              <h1 className='text-black text-3xl font-bold '>SKILLS</h1>
              <h2 className='font-semibold text-xl text-black-500 mt-9'>PROGRAMMING LANGUAGES & TOOLS</h2>
              <div className="space-x-5 mt-4 text-[48px]" aria-label="Programming Languages and Tools">
                <span aria-label="JavaScript" title="JavaScript">
                  <i className="fa-brands fa-js text-yellow-400"></i>
                </span>
                <span aria-label="CSS3" title="CSS3">
                  <i className="fa-brands fa-css3-alt text-blue-500"></i>
                </span>
                <span aria-label="React" title="React">
                  <i className="fa-brands fa-react text-cyan-400"></i>
                </span>
                <span aria-label="Tailwind CSS" title="Tailwind CSS">
                  <i className="fa-brands fa-tailwind text-teal-400"></i>
                </span>
                <span aria-label="HTML5" title="HTML5">
                  <i className="fa-brands fa-html5 text-orange-500"></i>
                </span>
                <span aria-label="TypeScript" title="TypeScript">
                  <i className="fa-solid fa-code text-blue-700"></i>
                </span>
                <span aria-label="npm" title="npm">
                  <i className="fa-brands fa-npm text-red-600"></i>
                </span>
              </div>
              <h2 className='font-semibold text-xl text-black-500 mt-9'>WORKFLOW</h2>
              <ul className="list">
                <li>Mobile-First, Responsive Design</li>
                <li>Cross Browser Testing & Debugging</li>
                <li>Cross Functional Teams</li>
                <li>Functionality</li>
              </ul>
            </div>
            <div ref={interestRef} id='interest' className='pt-20'>
              <h1 className='text-black text-3xl font-bold '>INTERESTS</h1>
              <p className='mt-4 text-black-500 font-bold'>Outside the world of coding, I find joy in sharing knowledge and helping others grow.
              Whether it’s explaining a concept or guiding someone through a challenge, teaching is something that energizes me.</p>
              <p className='mt-4 text-black-500 font-bold'>
              I believe learning is most impactful when it’s shared.
              Beyond tech, I treasure the moments I get to connect with the people who matter most.
              Those conversations and shared experiences keep me grounded and inspired.
              For me, community and connection are just as important as code</p>
            </div>
            
        </div>
        
        
    </div>
    
  )
}

export default App
