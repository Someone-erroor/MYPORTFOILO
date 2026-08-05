export default function Contact() {
  return (
    <section
      id="contact"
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
          Contact Me
        </h2>


        <p
          className="
          text-gray-400
          text-sm
          sm:text-base
          mt-3
          "
        >
          Let's connect and build something amazing
        </p>


      </div>






      <div
        className="
        max-w-6xl
        mx-auto
        grid
        grid-cols-1
        lg:grid-cols-2
        gap-8
        lg:gap-12
        "
      >






        {/* Contact Info */}


        <div
          className="
          bg-white/5
          border
          border-white/10
          rounded-2xl
          p-5
          sm:p-6
          "
        >


          <h3
            className="
            text-2xl
            font-semibold
            "
          >
            Let's Talk
          </h3>



          <p
            className="
            text-gray-400
            mt-4
            leading-relaxed
            "
          >
            I am always open to discussing new projects,
            frontend opportunities and creative ideas.
          </p>





          <div className="mt-8 space-y-5">


            <div>

              <h4 className="font-semibold">
                Email
              </h4>

              <p className="text-gray-400">
                ravikishan76768@gmail.com
              </p>

            </div>





            <div>

              <h4 className="font-semibold">
                Location
              </h4>

              <p className="text-gray-400">
                Bangalore, Karnataka
              </p>

            </div>






            <div>

              <h4 className="font-semibold">
                Social
              </h4>


              <div className="flex gap-5 mt-3">


                <a
                  href="https://linkedin.com/in/ravi-kishan-varma"
                  target="_blank"
                  className="text-blue-400 hover:underline"
                >
                  LinkedIn
                </a>



                <a
                  href="https://github.com/Someone-erroor"
                  target="_blank"
                  className="text-blue-400 hover:underline"
                >
                  GitHub
                </a>


              </div>


            </div>



          </div>



        </div>









        {/* Contact Form */}


        <form
          className="
          bg-white/5
          border
          border-white/10
          rounded-2xl
          p-5
          sm:p-6
          "
        >


          <div className="space-y-5">


            <input
              type="text"
              placeholder="Your Name"
              className="contact-input"
            />



            <input
              type="email"
              placeholder="Your Email"
              className="contact-input"
            />




            <input
              type="text"
              placeholder="Subject"
              className="contact-input"
            />





            <textarea
              placeholder="Your Message"
              className="
              contact-input
              resize-none
              "
            />





            <button
              type="submit"
              className="
              contact-button
              "
            >
              Send Message →
            </button>



          </div>


        </form>



      </div>


    </section>
  );
}