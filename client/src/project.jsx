import wordgame2 from './assets/wordguessing2.png';
import java from './assets/java.png';
import python from './assets/python.png';
import wordgame1 from './assets/wordguessing1.png';
export default function Project() {
    return (
        <div>
            <h2>My Projects</h2>
            <p>Here are some of my projects:</p>
            <ul>
                <li>Python Project: Created an date converter where if the user enters a date such as "October 13, 2006" or "10/13/2006", it will return the date as "YYYY-MM-DD" format</li>
                <p>Programming Language Used: Python</p>
                <p><img src={python} alt="Python Project" style={{ width: '300px', borderRadius: '10px' }} /></p>
                <li>Java Project: Developed a interactive quiz application that tests the user knowledge about Java Programming concepts</li>
                <p>Programming Language Used: Java</p>
                <p><img src={java} alt="Java Project" style={{ width: '300px', borderRadius: '10px' }} /></p>
                <li>JavaScript Project: Created a word guessing game (like Wordle) where the user can either pick classic mode or timed mode</li>
                <p>Programming Languages Used: JavaScript, HTML, CSS</p>
                <img src={wordgame1} alt="Word Guessing Game 1" style={{ width: '300px', borderRadius: '10px' }} />
                <img src={wordgame2} alt="Word Guessing Game 2" style={{ width: '300px', borderRadius: '10px' }} />
            </ul>
        </div>
    );
}