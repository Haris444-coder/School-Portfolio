import resume from './assets/Resume.pdf';
import image from './assets/image.jpg';
export default function About() {
    return (
        <div>
            
            <h2>About Me</h2>
            <img src={image} alt="Haris Maleji" style={{ width: '200px', borderRadius: '10px' }} />
            <p>My name is Haris Maleji, and I am a student at Centennial College who has experience in C#, Java, Python, C++, 
                Web Development (HTML/CSS/JavaScript), SQL and Unix/Linux. 
                I am passionate about learning how to code and exploring coding as a whole. As well as to 
                be able to build diverse applications.</p>
            <p>Here is a link to my resume: <a href={resume} target="_blank">Resume</a></p>
        </div>
    );
}