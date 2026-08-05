export default function Footer() {
    return (
        <footer className="footer-container border-t border-zinc-800 bg-black mt-20">


            <div className="footer-wrapper">


                {/* Left Side */}

                <div className="footer-left">


                    <h1 className="text-white text-lg font-semibold">
                        © 2026 Ravi Kishan Varma
                    </h1>


                    <p className="text-zinc-400 text-sm">
                        Designed & Developed by Ravi Kishan Varma
                    </p>


                    <p className="text-zinc-400 text-sm">
                        Built with Next.js, React, Tailwind CSS & Node.js.
                    </p>


                </div>





                {/* Right Side */}


                <div className="footer-right">



                    {/* Contact */}


                    <div className="footer-contact">


                        <h2 className="text-white text-lg font-semibold mb-3">
                            Contact
                        </h2>


                        <p className="text-zinc-400">
                            Email
                        </p>


                        <p className="text-white text-sm mb-4 break-all">
                            ravikishan76768@gmail.com
                        </p>



                        <p className="text-zinc-400">
                            Phone
                        </p>


                        <p className="text-white text-sm">
                            +91 76768 34431
                        </p>


                    </div>






                    {/* Follow */}


                    <div className="footer-follow">


                        <h2 className="text-white text-lg font-semibold mb-3">
                            Follow
                        </h2>



                        <div className="footer-icons">


                            <a href="https://www.instagram.com/_.ra.vi__?igsh=MnJjc2JlbWY0dDlr"
                                target="_blank">

                                <svg
                                className="footer-icon"
                                xmlns="http://www.w3.org/2000/svg"
                                width="22"
                                height="22"
                                fill="white"
                                viewBox="0 0 24 24">

                                <path d="M8 3C5.239 3 3 5.239 3 8V16C3 18.761 5.239 21 8 21H16C18.761 21 21 18.761 21 16V8C21 5.239 18.761 3 16 3H8ZM18 5C18.552 5 19 5.448 19 6C19 6.552 18.552 7 18 7C17.448 7 17 6.552 17 6C17 5.448 17.448 5 18 5ZM12 7C14.761 7 17 9.239 17 12C17 14.761 14.761 17 12 17C9.239 17 7 14.761 7 12C7 9.239 9.239 7 12 7ZM12 9A3 3 0 0 0 9 12A3 3 0 0 0 12 15A3 3 0 0 0 15 12A3 3 0 0 0 12 9Z"/>

                                </svg>

                            </a>




<a
href="https://www.linkedin.com/in/ravi-kishan-varma"
target="_blank"
>


<svg
className="social-icon"
xmlns="http://www.w3.org/2000/svg"
width="20"
height="20"
fill="white"
viewBox="0 0 30 30"
>


<path d="M24,4H6C4.895,4,4,4.895,4,6v18c0,1.105,0.895,2,2,2h18c1.105,0,2-0.895,2-2V6C26,4.895,25.105,4,24,4z M10.954,22h-2.95v-9.492h2.95V22z M9.449,11.151c-.951,0-1.72-.771-1.72-1.72c0-.949.77-1.719 1.72-1.719c.948,0,1.719.771 1.719,1.719C11.168,10.38,10.397,11.151,9.449,11.151z M22.004,22h-2.948v-4.616c0-1.101-.02-2.517-1.533-2.517c-1.535,0-1.771,1.199-1.771,2.437V22h-2.948v-9.492h2.83v1.297h0.04c0.394-.746,1.356-1.533,2.791-1.533c2.987,0 3.539,1.966 3.539,4.522V22z"/>


</svg>


</a>





                            <a href="https://github.com/Someone-erroor"
                            target="_blank">


                                <svg
                                className="footer-icon"
                                xmlns="http://www.w3.org/2000/svg"
                                width="22"
                                height="22"
                                fill="white"
                                viewBox="0 0 50 50">


                                <path d="M25 2C12.318 2 2 12.318 2 25C2 35.164 8.63 43.804 17.791 46.836C18.502 46.53 19 45.823 19 45V39.6C19 39.403 19.016 39.198 19.041 38.99C19.027 38.994 19.014 38.997 19 39C19 39 16 39 15.4 39C13.9 39 12.6 38.4 12 37.2C11.3 35.9 11 33.7 9.2 32.5C8.9 32.3 9.1 32 9.7 32.1C10.3 32.2 11.6 33 12.4 34.1C13.3 35.2 14.2 36.1 15.8 36.1C18.287 36.1 19.62 35.975 20.422 35.545C21.356 34.156 22.649 33.1 24 33V32.975C18.332 32.793 14.711 30.909 13.025 28C9.36 28.042 6.169 28.405 4.348 28.707C4.29 28.38 4.24 28.051 4.197 27.72C5.994 27.424 9.04 27.073 12.542 27.006C12.43 26.73 12.333 26.447 12.251 26.157C8.74 25.979 5.71 26.118 4.064 26.254C4.044 25.922 4.017 25.591 4.013 25.255C5.662 25.12 8.61 24.985 12.031 25.144C11.952 24.644 11.901 24.133 11.901 23.601C11.901 21.901 12.501 20.101 13.601 18.601C13.101 16.901 12.401 13.301 13.801 12C16.501 12 18.201 13.301 19.301 14.101C21 13.4 22.9 13 25 13C27.1 13 29 13.4 30.6 14.1C31.5 13.3 33.4 12 36.1 12C37.6 13.4 36.8 17 36.3 18.6C37.4 20.1 38 21.8 37.9 23.6C37.9 24.084 37.855 24.551 37.79 25.009C41.289 24.837 44.317 24.975 45.994 25.111C45.992 25.448 45.961 25.777 45.943 26.11C44.272 25.972 41.168 25.83 37.584 26.021C37.495 26.357 37.387 26.684 37.259 27.001C40.805 27.047 43.924 27.39 45.807 27.69C45.764 28.022 45.714 28.351 45.656 28.677C43.744 28.371 40.485 28.013 36.777 27.995C35.112 30.873 31.557 32.75 26 32.969V33C28.6 33 31 36.9 31 39.6V45C31 45.823 31.498 46.53 32.209 46.836C41.37 43.804 48 35.164 48 25C48 12.318 37.683 2 25 2Z"/>

                                </svg>

                            </a>



                        </div>


                    </div>



                </div>


            </div>


        </footer>
    );
}