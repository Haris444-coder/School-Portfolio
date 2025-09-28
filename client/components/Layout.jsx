import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../src/assets/logo.png';
export default function Layout() {
    return (
        <div>
            <h1>My Portfolio</h1>
            <nav>
                <Link to="/"><img src={logo} alt="Logo" style={{height: '50px'}} /></Link>
                <Link to="/"> Home Page</Link> | 
                <Link to="/about"> About Me</Link> |
                <Link to="/project"> My Projects</Link> |
                <Link to="/education"> Education</Link> |
                <Link to="/services"> Services</Link> |
                <Link to="/contact"> Contact Me</Link>
            </nav>
            <br />
        </div>
    );
}