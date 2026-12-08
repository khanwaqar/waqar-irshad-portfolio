import React from 'react'

import { Navbar, Footer, Landing, About, Skills, Testimonials, Blog, Education, Experience, Contacts, Projects, Services, Achievement } from '../../components'
import SEO from '../../components/SEO/SEO'

function Main() {
    return (
        <div>
            <SEO />
            <Navbar />        
            <Landing />
            <About />
            <Skills />
            <Experience />  
            <Projects />
            <Services />
            <Education />
            <Achievement />
            <Testimonials />
            <Blog />
            <Contacts />
            <Footer />
        </div>
    )
}

export default Main
