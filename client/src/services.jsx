import csharp1 from './assets/csharp1.png';
import csharp2 from './assets/csharp2.png';
import madlibs1 from './assets/madlibs1.png';
import madlibs2 from './assets/madlibs2.png';
import singer1 from './assets/singer1.png';
import singer2 from './assets/singer2.png';
import traffic1 from './assets/traffic1.png';
import traffic2 from './assets/traffic2.png';

export default function Services() {
    return (
        <div>
            <h2>Services Offered</h2>
            <p>I offer a range of services to help you with your software development needs:</p>
            <ul>
                <li>Web Development</li>
                <ol>
                    <li>JavaScript</li>
                    <li>React</li>
                    <li>HTML/CSS</li>
                </ol>
                <li>Backend Development</li>
                <ol>
                    <li>Python</li>
                    <li>Java</li>
                    <li>Node.js</li>
                    <li>C#</li>
                </ol>
                <li>Database Design and Management</li>
                <ol>
                    <li>SQL</li>
                    <li>NoSQL</li>
                    <li>MongoDB</li>
                </ol>
            </ul>
            <h3>Web Development Code</h3>
            <p>Below are some examples of my web development code:</p>
            <ul>
                <li><p>JavaScript Example:</p>
                    <img src={madlibs1} alt="Mad Libs Game 1" style={{ width: '300px', borderRadius: '10px' }} />
                    <img src={madlibs2} alt="Mad Libs Game 2" style={{ width: '300px', borderRadius: '10px' }} />
                </li>
                <li><p>Traffic Light</p>
                    <img src={traffic1} alt="Traffic Light 1" style={{ width: '300px', borderRadius: '10px' }} />
                    <img src={traffic2} alt="Traffic Light 2" style={{ width: '300px', borderRadius: '10px' }} />
                </li>
            </ul>
            <h3>Backend Development Code</h3>
            <p>Below are some examples of my backend development code:</p>
            <ul>
                <li><p>C# Example:</p>
                    <img src={csharp1} alt="C# Example 1" style={{ width: '300px', borderRadius: '10px' }} />
                    <img src={csharp2} alt="C# Example 2" style={{ width: '300px', borderRadius: '10px' }} />
                </li>
                <li><p>Java Example:</p>
                    <img src={singer1} alt="Java Example 1" style={{ width: '300px', borderRadius: '10px' }} />
                    <img src={singer2} alt="Java Example 2" style={{ width: '300px', borderRadius: '10px' }} />
                </li>
            </ul>
        </div>
    );
}