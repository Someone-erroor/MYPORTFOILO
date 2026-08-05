import Link from "next/link";

export default function Main() {

return (

<div className="hero-container">


<div className="hero-card">



{/* LEFT PROFILE SECTION */}

<div className="profile-card">


<div className="profile-content">


<img
className="profile-image"
src="/profile.png"
alt="Ravi Kishan Varma"
/>



<h1 className="profile-name">
Ravi Kishan Varma
</h1>



<div className="profile-line"></div>



<p className="profile-role">
FULL STACK DEVELOPER
</p>


</div>





{/* SOCIAL ICONS */}

<div className="social-icons">



<a 
href="https://www.instagram.com/_.ra.vi__?igsh=MnJjc2JlbWY0dDlr"
target="_blank"
>


<svg
className="social-icon"
xmlns="http://www.w3.org/2000/svg"
width="20"
height="20"
fill="white"
viewBox="0 0 24 24"
>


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








<a
href="https://github.com/Someone-erroor"
target="_blank"
>


<svg
className="social-icon"
xmlns="http://www.w3.org/2000/svg"
width="20"
height="20"
fill="white"
viewBox="0 0 50 50"
>


<path d="M17.791,46.836C18.502,46.53,19,45.823,19,45v-5.4c0-0.197,0.016-0.402,0.041-0.61C19.027,38.994,19.014,38.997,19,39c0,0-3,0-3.6,0c-1.5,0-2.8-0.6-3.4-1.8c-0.7-1.3-1-3.5-2.8-4.7C8.9,32.3,9.1,32,9.7,32c0.6,0.1,1.9,0.9,2.7,2c0.9,1.1,1.8,2,3.4,2c2.487,0,3.82-.125,4.622-.555C21.356,34.056,22.649,33,24,33v-.025c-5.668-.182-9.289-2.066-10.975-4.975c-3.665.042-6.856.405-8.677.707c-.058-.327-.108-.656-.151-.987c1.797-.296,4.843-.647,8.345-.714c-.112-.276-.209-.559-.291-.849c-3.511-.178-6.541-.039-8.187.097c-.02-.332-.047-.663-.051-.999c1.649-.135,4.597-.27,8.018-.111c-.079-.5-.13-1.011-.13-1.543c0-1.7,.6-3.5,1.7-5c-.5-1.7-1.2-5.3,.2-6.6c2.7,0,4.6,1.3,5.5,2.1C21,13.4,22.9,13,25,13s4,.4,5.6,1.1c.9-.8,2.8-2.1,5.5-2.1c1.5,1.4,.7,5,.2,6.6c1.1,1.5,1.7,3.2,1.6,5c0,.484-.045,.951-.11,1.409c3.499-.172,6.527-.034,8.204,.102c-.002,.337-.033,.666-.051,.999c-1.671-.138-4.775-.28-8.359-.089c-.089,.336-.197,.663-.325,.98c3.546,.046,6.665,.389,8.548,.689c-.043,.332-.093,.661-.151,.987c-1.912-.306-5.171-.664-8.879-.682C35.112,30.873,31.557,32.75,26,32.969V33c2.6,0,5,3.9,5,6.6V45c0,.823,.498,1.53,1.209,1.836C41.37,43.804,48,35.164,48,25C48,12.318,37.683,2,25,2S2,12.318,2,25C2,35.164,8.63,43.804,17.791,46.836z"/>


</svg>


</a>



</div>


</div>









{/* RIGHT CONTENT */}


<div className="hero-content">



<div>


<h1 className="hello-title">
Hello
</h1>


<p className="hello-subtitle">
Here's who I am & what I build
</p>


</div>





<div className="hero-buttons">


<Link href="/resume">

<button>
Resume
</button>

</Link>



<Link href="/projets">

<button>
Projects
</button>

</Link>



</div>







<div className="about-text">


<p>
I'm Ravi Kishan Varma, a Full Stack Developer passionate about building modern, responsive, and user-friendly web applications. I enjoy transforming ideas into functional digital experiences using clean code and modern technologies.
</p>



<p>
My primary tech stack includes Next.js, React, JavaScript, Tailwind CSS, Node.js, Express.js, and MongoDB. I'm currently pursuing my M.Sc. in Full Stack Development while continuously improving my skills through real-world projects and hands-on development.
</p>



</div>



</div>



</div>


</div>

);

}