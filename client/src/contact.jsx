import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './contact.css';

export default function Contact() {
    // state for form fields
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        contactNumber: "",
        email: "",
        message: ""
    });

    // handle input changes
    function handleChange(e) {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    // handle form submit
    const navigate = useNavigate();
    function handleSubmit(e) {
        e.preventDefault();
        console.log(formData);
        navigate("/");
    }

    return (
        <div className="contact-page">
            {/* Contact Info Panel */}
            <div className="contact-info">
                <h2>Contact Information</h2>
                <p><strong>Email:</strong> <a href="mailto:hmaleji@gmail.com">
                    hmaleji@gmail.com</a></p>
                <p><strong>Phone:</strong> (647) 904-9235</p>
                <p><strong>Github:</strong> <a href="https://github.com/Haris444-coder" target="_blank" 
                rel="noopener noreferrer">My Github Account</a></p>
                <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/haris-maleji-1b0934194/" 
                target="_blank" rel="noopener noreferrer">My LinkedIn Profile</a></p>
            </div>


            <form className="contact-form" onSubmit={handleSubmit}>
                <h2>Send Me a Message</h2>
                <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    required
                />
                <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    required
                />
                <input
                    type="tel"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleChange}
                    placeholder="Contact Number"
                />
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    required
                />
                <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Message"
                    rows="5"
                    required
                />
                <button type="submit">Send</button>
            </form>
        </div>
    );
}