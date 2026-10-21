document.addEventListener('DOMContentLoaded', () => {
    // 1. Populate Hero Section
    document.getElementById('hero-name').textContent = portfolioData.personal.name;
    document.getElementById('hero-role').textContent = portfolioData.personal.role;
    document.getElementById('hero-tagline').textContent = portfolioData.personal.tagline;
    document.getElementById('profile-img').src = portfolioData.personal.profilePicture;
    if (portfolioData.personal.resume) {
        document.getElementById('resume-btn').href = portfolioData.personal.resume;
    }

    // 2. Populate About Section
    document.getElementById('about-text').textContent = portfolioData.about;

    // 3. Populate Skills Section
    const skillsContainer = document.getElementById('skills-container');
    portfolioData.skills.forEach(skillGroup => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'skill-category';
        
        const title = document.createElement('h3');
        title.textContent = skillGroup.category;
        
        const list = document.createElement('ul');
        skillGroup.items.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            list.appendChild(li);
        });
        
        categoryDiv.appendChild(title);
        categoryDiv.appendChild(list);
        skillsContainer.appendChild(categoryDiv);
    });

    // 3.5 Populate Education Section
    const educationContainer = document.getElementById('education-container');
    if (portfolioData.education && educationContainer) {
        portfolioData.education.forEach(edu => {
            const eduItem = document.createElement('div');
            eduItem.className = 'education-item';
            
            const title = document.createElement('h3');
            title.textContent = edu.degree;
            
            const inst = document.createElement('h4');
            inst.textContent = edu.institution;
            
            const year = document.createElement('span');
            year.className = 'education-year';
            year.textContent = edu.year;
            
            const desc = document.createElement('p');
            desc.textContent = edu.description;
            
            eduItem.appendChild(title);
            eduItem.appendChild(inst);
            eduItem.appendChild(year);
            eduItem.appendChild(desc);
            
            educationContainer.appendChild(eduItem);
        });
    }

    // 4. Populate Projects Section
    const projectsContainer = document.getElementById('projects-container');
    portfolioData.projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        
        const imgWrapper = document.createElement('div');
        imgWrapper.className = 'project-img-wrapper';
        
        const img = document.createElement('img');
        img.className = 'project-image';
        img.src = project.image;
        img.alt = project.title;
        imgWrapper.appendChild(img);
        
        const info = document.createElement('div');
        info.className = 'project-info';
        
        const title = document.createElement('h3');
        title.textContent = project.title;
        
        const desc = document.createElement('p');
        desc.textContent = project.description;
        
        const techTags = document.createElement('div');
        techTags.className = 'project-tech';
        project.technologies.forEach(tech => {
            const tag = document.createElement('span');
            tag.className = 'tech-tag';
            tag.textContent = tech;
            techTags.appendChild(tag);
        });
        
        const link = document.createElement('a');
        link.href = project.link;
        link.className = 'btn btn-secondary';
        link.textContent = 'View Project';
        link.target = '_blank';
        
        info.appendChild(title);
        info.appendChild(desc);
        info.appendChild(techTags);
        info.appendChild(link);
        
        card.appendChild(imgWrapper);
        card.appendChild(info);
        
        projectsContainer.appendChild(card);
    });

    // 5. Populate Contact Section
    document.getElementById('contact-email').href = `mailto:${portfolioData.personal.email}`;
    document.getElementById('display-email').textContent = portfolioData.personal.email;
    document.getElementById('display-phone').textContent = portfolioData.personal.phone;
    document.getElementById('display-location').textContent = portfolioData.personal.location;
    document.getElementById('contact-github').href = portfolioData.personal.github;
    document.getElementById('contact-linkedin').href = portfolioData.personal.linkedin;

    // 6. Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();
    document.getElementById('footer-name').textContent = portfolioData.personal.name;
});
