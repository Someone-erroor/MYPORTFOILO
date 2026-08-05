
export default function Resume() {
  return (
    <section
      id="resume"
      className="
      bg-black
      text-white
      px-4
      sm:px-6
      md:px-12
      lg:px-20
      py-12
      sm:py-16
      lg:py-20
      "
    >


      {/* Heading */}

      <div className="text-center mb-10 sm:mb-14">

        <h2
          className="
          text-3xl
          sm:text-4xl
          lg:text-5xl
          font-bold
          "
        >
          Resume
        </h2>

        <p
          className="
          text-gray-400
          text-sm
          sm:text-base
          mt-3
          "
        >
          My education, experience, skills and achievements
        </p>

      </div>



      <div
        className="
        max-w-7xl
        mx-auto
        grid
        grid-cols-1
        md:grid-cols-2
        gap-5
        sm:gap-6
        lg:gap-8
        "
      >

        {/* EDUCATION */}

        <div className="resume-card">

          <h3 className="resume-title  font-bold  ">
            Education:
          </h3>


          <div className="resume-item">

            <h4>
              M.Sc Full Stack Development
            </h4>

            <p>
              Jain (Deemed-to-be University), Bangalore
            </p>

            <span>
              2025 - 2027
            </span>

            <small>
              CGPA: 9/10
            </small>

          </div>


          <div className="resume-item mt-6">

            <h4>
              Bachelor of Computer Applications (BCA)
            </h4>

            <p>
              Seshadripuram First Grade College, Bangalore
            </p>

            <span>
              2022 - 2025
            </span>

            <small>
              CGPA: 9/10
            </small>

          </div>


        </div>





        {/* EXPERIENCE */}

        <div className="resume-card">


          <h3 className="resume-title">
            Experience
          </h3>


          <div className="resume-item">


            <h4>
              Web Development Intern
            </h4>

            <p>
              Heireach Media Pvt. Ltd.
            </p>


            <span>
              Feb 2025 - Apr 2025
            </span>


            <small>
              Built responsive interfaces using HTML, CSS,
              JavaScript, React.js, Next.js and Tailwind CSS.
            </small>


          </div>




          <div className="resume-item mt-6">


            <h4>
              Web Development Intern
            </h4>

            <p>
              Heireach Media Pvt. Ltd.
            </p>


            <span>
              Jun 2026 - Jul 2026
            </span>


            <small>
              Worked on reusable components, UI improvement,
              animations and frontend development.
            </small>


          </div>


        </div>







        {/* SKILLS */}

        <div className="resume-card">


          <h3 className="resume-title">
            Technical Skills
          </h3>


          <div className="resume-text">

            <p>
              <b>Frontend:</b>
              HTML5, CSS3, JavaScript, React.js,
              Next.js, Tailwind CSS
            </p>


            <p>
              <b>Backend:</b>
              Node.js, Express.js, REST APIs, MongoDB
            </p>


            <p>
              <b>Tools:</b>
              Git, GitHub, VS Code, Postman
            </p>


            <p>
              <b>Concepts:</b>
              Responsive Design, DOM Manipulation,
              Event Handling, Component Architecture
            </p>


          </div>


        </div>







        {/* PROJECTS */}

        <div className="resume-card">


          <h3 className="resume-title">
        Projects
          </h3>



          <div className="resume-item">


            <h4>
              GTA V Scroll Animation Website
            </h4>


            <small>
              GSAP • Tailwind CSS • JavaScript
            </small>


            <a
              href="https://gta-scroll-clone-vlax.vercel.app/"
              target="_blank"
              className="resume-button"
            >
              Live Demo →
            </a>


          </div>





          <div className="resume-item mt-6">


            <h4>
              GTA V Video Landing Page
            </h4>


            <small>
              HTML • CSS • JavaScript
            </small>


            <a
              href="https://gta-clone-video-landing-page.vercel.app/"
              target="_blank"
              className="resume-button"
            >
              Live Demo →
            </a>


          </div>





          <div className="resume-item mt-6">


            <h4>
              OnePlus Landing Page Clone
            </h4>


            <small>
              HTML • CSS • Tailwind CSS
            </small>


            <a
              href="https://one-plus-landingclone.vercel.app/"
              target="_blank"
              className="resume-button"
            >
              Live Demo →
            </a>


          </div>



        </div>









        {/* CERTIFICATIONS */}


        <div className="resume-card">


          <h3 className="resume-title">
            Certifications
          </h3>


          <div className="resume-text">


            <p>
              Full Stack Development - GUVI
            </p>

            <a
              href="https://www.guvi.in/verify-certificate?id=H10B951923677hdj6y"
              target="_blank"
              className="resume-link"
            >
              Verify Certificate →
            </a>



            <p className="mt-5">
              HTML & CSS (English) - GUVI
            </p>


            <a
              href="https://www.guvi.in/verify-certificate?id=m2u74727f18AgC25"
              target="_blank"
              className="resume-link"
            >
              Verify Certificate →
            </a>


          </div>


        </div>







        {/* STRENGTH */}


        <div className="resume-card">


          <h3 className="resume-title">
            Core Strengths
          </h3>


          <ul className="resume-text space-y-3">


            <li>
              ✓ Responsive Web Development
            </li>


            <li>
              ✓ Reusable Component Development
            </li>


            <li>
              ✓ Clean UI Implementation
            </li>


            <li>
              ✓ Problem Solving
            </li>


            <li>
              ✓ Continuous Learning
            </li>


          </ul>


        </div>


      </div>


    </section>
  );
}