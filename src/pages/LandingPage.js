import React from 'react';
import './LandingPage.css';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import HeroParticles from '../components/HeroParticles/HeroParticles';
import MyPicture from '../assets/images/myPicture.webp';
import { SiAppwrite, SiCss, SiGithub, SiHtml5, SiJavascript, SiReact, SiVercel, SiNetlify, SiGit, SiWhatsapp, SiGmail, SiFacebook, SiX, SiDiscord, SiTelegram, SiInstagram, SiFigma, SiNextdotjs, SiSupabase, SiKalilinux, SiBootstrap } from '@icons-pack/react-simple-icons';
import { FaLinkedin } from 'react-icons/fa';
import useScrollReveal from '../hooks/useScrollReveal';

const skills = [<SiAppwrite size={50} />, <SiHtml5 size={50} />, <SiCss size={50} />, <SiJavascript size={50} />, <SiReact size={50} />, <SiGithub size={50} />, <SiFigma size={50} />, <SiVercel size={50} />, <SiNetlify size={50} />, <SiGit size={50} />, <SiNextdotjs size={50} />, <SiSupabase size={50} />, <SiKalilinux size={50} />, <SiBootstrap size={50} />];


const LandingPage = () => {
    useScrollReveal();

    return (

        <div className="landing-page" id='home'>
            <Navbar />
            {/*hero section*/}
            <div className="hero">
                <HeroParticles />
                <div className="hero-content">
                    <img src={MyPicture} alt="ali" className="scroll-reveal-scale" />
                    <div className="hero-text scroll-reveal">
                        <h1>ALi Abdellatif</h1>
                        <p>Software Engineering Student with a real world hands-on experience</p>
                        <button
                            className="hero-cta"
                            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
                            aria-label="Scroll to learn more"
                        >
                            <span>Discover More</span>
                            <svg className="hero-cta-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </button>
                    </div>
                </div>


            </div>
            {/*Projects section*/}
            <div className='projects' id='projects'>
                <div className='projects-title scroll-reveal'>
                    <h1> Hands-on Experience </h1>
                    <p> learned many things from publishing projects to production </p>
                </div>

                {/* projects cards */}
                <div className='project-cards-holder'>

                    <a href='https://amanak-sd.com' className='amanak-card scroll-reveal stagger-1' target='_blank' rel='noopener noreferrer'>


                        <h1> Warehouse Management Ecosystem </h1>
                        <p>
                            Developed an end-to-end Warehouse Management and Sales Ecosystem designed for reliability in regions with unstable network infrastructure. The system was architected to handle complex inventory movements while maintaining 100% data integrity during connection drops.
                        </p>
                        <p>
                            <ul>
                                <li> <strong>Role-Based Access Control : </strong> multi-tiered authorization system defining specific permissions for Admins, Warehouse Managers, and Sales Staff. to ensure data security and operational accountability.</li>
                                <li> <strong>Reliability : </strong> Implemented Atomic Transactions to prevent partial data entries or ghost stock issues, ensures that if a connection fails mid transaction the data remains consistent.</li>
                                <li> <strong>Optimized Performance : </strong> Utilized smart caching and lightweight query structures to minimize bandwidth consumption, delivering smooth user experience even on unstable networks.</li>
                                <li> <strong>Bulk Operations : </strong> Developed a specialized sales module capable of processing large scale updates, such as Global Percentage based Price Adjustments, efficiently and reliably.</li>
                            </ul>
                        </p>

                    </a>

                    <a href='https://design-by-drop.vercel.app' className='dbd-card scroll-reveal stagger-2' target='_blank' rel='noopener noreferrer'>

                        <h1> Design By Drop </h1>
                        <p>
                            built a free open source tool to help HTML CSS beginners to create simple designs without writing code, simple yet effective tool uses shapes and other HTML elements to create designs, allowing users to change colors, sizes, positions, and other properties of the elements, and export the code to use in their projects, with the ability to download a ready to use HTML file with all the styles and structure.
                        </p>

                    </a>

                    <a href='https://play.google.com/store/apps/details?id=com.zaytooon.sudandelivery' className='Zaytooon-card scroll-reveal stagger-3' target='_blank' rel='noopener noreferrer'>

                        <h1> Food Delivery Platform </h1>
                        <p>
                            built a completed food Delivery System, which includes a customer app, a driver app, and an admin panel. <br /> <br />
                            Zaytooon is name of the production app, which is launched and used currently in Sudan, custumer app is now live on google play with over 1000+ downloads , you can search "Zaytooon Sudan" on google play to check it out
                        </p>

                    </a>

                    <a href='https://github.com/249f' className='d4-card scroll-reveal stagger-4'>
                        <h1>Social Media Platform</h1>
                        <p>
                            building a simple social media platform using pure html css and vanilla javascript, the idea is to practice web development fundmentals and Restful API , this project is still under development.

                        </p>

                    </a>


                </div>

                <div className="projects-cta-holder">
                    <Link className="projects-cta" to="/projects">See All Projects</Link>
                </div>


            </div>


            {/* skills section */}
            <div className='skills' id='skills'>
                <div className='skills-title scroll-reveal'>
                    <h1>Skills</h1>
                    <p>improving and learning everyday</p>
                </div>


                <div className='skills-content'>

                    <div className="skills-marquee-container">
                        <div className="skills-marquee-track">

                            {/* Group 1 */}
                            <div className="skills-text-holder">
                                {skills.map((skill, index) => (
                                    <h1 key={`g1-${index}`} className="skill-text">{skill}</h1>
                                ))}
                            </div>

                            {/* Group 2 (The Loop Closer) */}
                            <div className="skills-text-holder">
                                {skills.map((skill, index) => (
                                    <h1 key={`g2-${index}`} className="skill-text">{skill}</h1>
                                ))}
                            </div>

                        </div>
                    </div>

                    {/* skills  details */}

                    <h1 className='title scroll-reveal-left'>Tech Stack :</h1>
                    <div className='skills-details'>
                        <div className='skill-card scroll-reveal-scale stagger-1'>
                            <h1>HTML</h1>
                            <p>Advanced Level with deep understanding of syntax and accessibility.</p>
                        </div>
                        <div className='skill-card-css scroll-reveal-scale stagger-2'>
                            <h1>CSS</h1>
                            <p>Good understanding with the ability to create complex and stunning layouts and animations, while keeping it responsive with different screen sizes.</p>
                        </div>
                        <div className='skill-card-appwrite scroll-reveal-scale stagger-3'>
                            <h1>Appwrite</h1>
                            <p>Been a heavy user of appwrite for the past year, used it in multiple projects and have a deep understanding of its features and capabilities.</p>
                        </div>
                        <div className='skill-card scroll-reveal-scale stagger-4'>
                            <h1>JavaScript</h1>
                            <p>Advanced Level with the ability to create complex and interactive web pages.</p>
                        </div>
                        <div className='skill-card scroll-reveal-scale stagger-5'>
                            <h1>React.js</h1>
                            <p>Basic understanding with the ability to create simple and interactive web applications.</p>
                        </div>




                    </div>

                    {/* Technical skills */}

                    <h1 className='title scroll-reveal-left'>Soft Skills :</h1>
                    <div className='soft-skills'>

                        <div className='soft-skill-card scroll-reveal stagger-1'>
                            <h2> Continuous Learning :  </h2>
                            <p>
                                Constantly improving my skills, exploring new technologies, and adapting to evolving frontend development practices.
                            </p>
                        </div>
                        <div className='soft-skill-card scroll-reveal stagger-2'>
                            <h2> Problem Solving :  </h2>
                            <p>
                                I approach complex challenges with a logic driven mindset, focusing on finding the most efficient, scalable solutions for the end user.
                            </p>
                        </div>

                        <div className='soft-skill-card scroll-reveal stagger-3'>
                            <h2>Time Management : </h2>
                            <p>
                                Prioritizing tasks, organizing development workflows, and delivering features efficiently within project deadlines.
                            </p>
                        </div>
                    </div>




                    <h1 className='title scroll-reveal-left'>Engineering Mindset :</h1>
                    <div className='soft-skills'>

                        <div className='soft-skill-card scroll-reveal stagger-1'>
                            <h2> Risk prediction :  </h2>
                            <p>
                                I proactively analyze the impact of every architectural decision, ensuring system stability while minimizing potential technical debt.
                            </p>
                        </div>


                        <div className='soft-skill-card scroll-reveal stagger-2'>
                            <h2>Budget Utilization : </h2>
                            <p>
                                Finding the best way to lower the expenses of the project and maximize the benefits.
                            </p>
                        </div>
                    </div>












                </div>
            </div>

            {/* Contact section */}
            <div className='contact' id='contact'>
                <div className='contact-title scroll-reveal-left'>
                    <h1>Contact Me :</h1>
                    <p>Feel free to get in touch with me on any socail media platform</p>
                </div>
                <div className='contact-content'>
                    <a href="https://wa.me/249998651881" className='contact-card scroll-reveal-scale stagger-1'>
                        <SiWhatsapp size={45} />
                        <h6>Whatsapp</h6>
                    </a>
                    <a href="mailto:real249ali@gmail.com" className='contact-card scroll-reveal-scale stagger-2'>
                        <SiGmail size={45} />
                        <h6>Email</h6>
                    </a>
                    <a href="https://www.linkedin.com/in/ali-abdellatif-1482693a1" className='contact-card scroll-reveal-scale stagger-3'>
                        <FaLinkedin size={45} />
                        <h6>Linkedin</h6>
                    </a>
                    <a href="https://github.com/249f" className='contact-card scroll-reveal-scale stagger-4'>
                        <SiGithub size={45} />
                        <h6>GitHub</h6>
                    </a>

                    <a href="https://www.facebook.com/lgezz" className='contact-card scroll-reveal-scale stagger-5'>
                        <SiFacebook size={45} />
                        <h6>Facebook</h6>
                    </a>
                    <a href="https://twitter.com/249_ff" className='contact-card scroll-reveal-scale stagger-1'>
                        <SiX size={45} />
                        <h6>X</h6>
                    </a>
                    <a href="https://discord.gg/mSYMs58t" className='contact-card scroll-reveal-scale stagger-2'>
                        <SiDiscord size={45} />
                        <h6>Discord</h6>
                    </a>
                    <a href="https://t.me/ali_abdellatif" className='contact-card scroll-reveal-scale stagger-3'>
                        <SiTelegram size={45} />
                        <h6>Telegram</h6>
                    </a>
                    <a href="https://www.instagram.com/ali.abdelllatif" className='contact-card scroll-reveal-scale stagger-4'>
                        <SiInstagram size={45} />
                        <h6>Instagram</h6>
                    </a>
                </div>

            </div>




        </div >

    );


};
export default LandingPage;