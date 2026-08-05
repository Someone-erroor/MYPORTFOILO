export default function Projects() {
  return (
    <section
      id="projects"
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
          Projects
        </h2>


        <p
          className="
          text-gray-400
          text-sm
          sm:text-base
          mt-3
          "
        >
          Some of my featured frontend projects
        </p>


      </div>






      <div
        className="
        max-w-7xl
        mx-auto
        space-y-14
        sm:space-y-20
        "
      >





        {/* Project 1 */}


        <div className="project-card">


          {/* Text */}

          <div className="project-content">


            <h3>
              GTA V Scroll Animation Website
            </h3>


            <p className="project-tech">
              HTML5 • CSS3 • Tailwind CSS • JavaScript • GSAP
            </p>



            <p className="project-description">

              Developed a GTA V inspired landing page with
              smooth scroll-triggered animations using GSAP.
              Created an engaging user experience with modern
              UI design, optimized animations and responsive layouts.

            </p>



            <a
              href="https://gta-scroll-clone-vlax.vercel.app/"
              target="_blank"
              className="project-button"
            >
              Live Demo →
            </a>


          </div>





          {/* Image */}


          <div className="project-image-box">


            <img
              src="project1.png"
              alt="GTA V Scroll Animation Website"
              className="project-image"
            />


          </div>



        </div>









        {/* Project 2 */}



        <div className="project-card">



          <div className="project-content">


            <h3>
              GTA V Video Landing Page
            </h3>


            <p className="project-tech">
              HTML5 • CSS3 • Tailwind CSS • JavaScript
            </p>




            <p className="project-description">

              Built a responsive landing page featuring
              immersive background videos and interactive
              sections with clean UI design.

            </p>



            <a
              href="https://gta-clone-video-landing-page.vercel.app/"
              target="_blank"
              className="project-button"
            >
              Live Demo →
            </a>



          </div>





          <div className="project-image-box">


            <img
              src="project2.png"
              alt="GTA V Video Landing Page"
              className="project-image"
            />


          </div>



        </div>









        {/* Project 3 */}




        <div className="project-card">



          <div className="project-content">


            <h3>
              OnePlus Landing Page Clone
            </h3>



            <p className="project-tech">
              HTML5 • CSS3 • Tailwind CSS • JavaScript
            </p>




            <p className="project-description">

              Recreated the OnePlus landing page with
              pixel-accurate layouts and responsive design.
              Applied modern frontend practices including
              typography and spacing.

            </p>




            <a
              href="https://one-plus-landingclone.vercel.app/"
              target="_blank"
              className="project-button"
            >
              Live Demo →
            </a>



          </div>





          <div className="project-image-box">


            <img
              src="project3.png"
              alt="OnePlus Landing Page"
              className="project-image"
            />


          </div>



        </div>





      </div>


    </section>
  );
}