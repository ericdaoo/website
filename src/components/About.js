import React, { useState, useEffect } from "react"

const About = () => {
    return (
        <div className="about" id="about">
            <h2 className="line-color"> About</h2>
            <div className="about-container">
                <img style={{ borderRadius: "1em" }} className="about-img" src={"/website/images/about_photo.jpg"}></img>
                <div className="bio">
                    <h4>Hi, my name is Eric,</h4>
                    <p className="bio-text">If my dog were to introduce me to you, he'd probably start by saying that I spend too much time in front of my laptop, before quickly abandoning the introduction to convince you to commission an illustration of him, just like I did for the cats above.</p>
                    <p></p>
                    <p className="bio-text">Jokes aside, I'd say that I'm the type of person who enjoys learning, exploring, trying new things. This is reflected in my educational background: psychology and computer science; the cities I have lived in: Philadelphia, Shanghai, Taipei, Lyon, and New York; and also my hobbies: language learning, Thai boxing, designing illustrations, coding, and exploring new cultures.</p>

                </div>

            </div>
        </div>
    )
};

export default About