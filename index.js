        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
            });
        });

        // Highlights the current section navigation link while scrolling
        window.addEventListener('scroll', () => {
            let current = '';
            document.querySelectorAll('section').forEach(section => {
                if (scrollY >= section.offsetTop - 200) current = section.getAttribute('id');
            });
            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
            });
        });
         
        // project links and buttons work
   const projects = {
    eatfine: {
        title: 'EatFine - Restaurant Website',
        description: 'A fully responsive restaurant website built with modern web technologies.',
        link: 'https://eatfine.vercel.app/index.html',  
        tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
        features: ['Modern UI', 'Interactive Menu', 'Optimized Performance', 'Cross-browser Compatible']
    },
    zabco: {
        title: 'Zabco UAE - Corporate Website',
        description: 'Professional corporate website developed through team collaboration.',
        link: 'https://zabcoae.com/',  
        tech: ['Frontend', 'Backend', 'Team Collaboration'],
        features: ['Professional Design', 'Backend Integration', 'Responsive Layout', 'Team Project']
    },
    travelapp: {
        title: 'Travel Mobile Application',
        description: 'A comprehensive mobile app for travel planning and booking.',
        link: 'https://youtu.be/_7lJo8En4lM?si=7_eIqvoGofIP6SKV',  
        tech: ['Mobile Development', 'UI/UX', 'App Architecture'],
        features: ['Intuitive Interface', 'Planning Tools', 'Modern Design', 'User Experience']
    },
     game: {
        title: 'Game',
        description: 'Personal portfolio showcasing skills and projects.',
        link: 'https://youtu.be/vVHDkGteKdc?si=xGoj1EiWYEv8lWmB',  
        tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
        features: ['Modern Design', 'Responsive', 'Animations', 'Project Showcase']
    }
};

       