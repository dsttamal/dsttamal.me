# Deabashis Sarker Tamal - Personal Portfolio Website

A modern, responsive personal portfolio website showcasing expertise in IoT, Robotics, AI, and Full-Stack Development.

## 🚀 Features

### Core Features
- **Responsive Design**: Optimized for all devices (mobile, tablet, desktop)
- **Dark Mode Toggle**: Seamless light/dark theme switching with user preference persistence
- **Smooth Scrolling Navigation**: Enhanced user experience with smooth page transitions
- **Animated Components**: Scroll-triggered animations using AOS (Animate On Scroll)
- **Interactive Elements**: Hover effects, typing animation, and dynamic interactions

### Sections
1. **Hero Section**: Dynamic typing animation with call-to-action buttons
2. **About Me**: Personal story, achievements, and key highlights
3. **Featured Projects**: Showcase of 6 major projects with technology stacks
4. **Technical Skills**: Categorized skill sets with interactive badges
5. **Contact Form**: Functional contact form with validation and email integration
6. **Social Links**: Professional social media connections

### Technical Highlights
- **Performance Optimized**: Fast loading with efficient asset management
- **SEO Friendly**: Proper meta tags and semantic HTML structure
- **Accessibility**: WCAG compliant with keyboard navigation support
- **PWA Ready**: Service worker implementation for offline functionality
- **Modern CSS**: Tailwind CSS with custom animations and effects

## 🛠️ Technologies Used

### Frontend
- **HTML5**: Semantic markup structure
- **Tailwind CSS**: Utility-first CSS framework
- **JavaScript (ES6+)**: Modern JavaScript with classes and modules
- **AOS Library**: Animate On Scroll animations
- **Font Awesome**: Icon library for UI elements

### Styling & Design
- **Inter Font**: Modern, readable typography
- **Custom CSS**: Enhanced animations and effects
- **Responsive Grid**: Flexible layout system
- **CSS Variables**: Consistent theming system

### Features & Functionality
- **Theme Management**: Local storage persistence
- **Form Handling**: Client-side validation with server simulation
- **Navigation**: Active section highlighting
- **Performance**: Optimized animations and lazy loading
- **PWA**: Service worker for offline capabilities

## 📁 Project Structure

```
dsttamal.me/
├── index.html              # Main HTML file
├── css/
│   └── style.css          # Custom CSS styles
├── js/
│   └── main.js            # JavaScript functionality
├── assets/
│   └── resume.pdf         # Resume download (placeholder)
├── sw.js                  # Service Worker for PWA
└── README.md              # Project documentation
```

## 🚦 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation & Setup

1. **Clone or Download the Project**
   ```bash
   git clone https://github.com/yourusername/dsttamal.me.git
   cd dsttamal.me
   ```

2. **Open in Browser**
   - Simply open `index.html` in your web browser
   - Or use a local server for better development experience:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Access the Website**
   - Direct file: `file:///path/to/index.html`
   - Local server: `http://localhost:8000`

### Customization

#### Personal Information
Edit the following sections in `index.html`:

1. **Hero Section**: Update name, title, and description
2. **About Section**: Modify personal story and achievements
3. **Projects Section**: Replace with your actual projects
4. **Skills Section**: Update with your technical skills
5. **Contact Section**: Add your actual contact information

#### Styling
- **Colors**: Modify CSS variables in `:root` selector
- **Fonts**: Change font family in Tailwind config
- **Animations**: Adjust timing and effects in `style.css`

#### Content
- **Resume**: Replace `assets/resume.pdf` with your actual resume
- **Images**: Add project images to `assets/` folder
- **Social Links**: Update social media URLs in contact section

## 🎨 Customization Guide

### Color Scheme
The website uses CSS custom properties for easy theming:

```css
:root {
    --primary-color: #3B82F6;    /* Blue */
    --secondary-color: #1E40AF;  /* Dark Blue */
    --accent-color: #F59E0B;     /* Amber */
    --dark-color: #0F172A;       /* Dark Navy */
    --dark-secondary: #1E293B;   /* Dark Gray */
}
```

### Adding New Projects
To add a new project, copy the project card structure in the projects section:

```html
<div class="project-card bg-white dark:bg-dark-secondary rounded-xl shadow-lg overflow-hidden" data-aos="fade-up" data-aos-delay="200">
    <div class="h-48 bg-gradient-to-br from-color-500 to-color-600 flex items-center justify-center">
        <i class="fas fa-icon text-6xl text-white"></i>
    </div>
    <div class="p-6">
        <h3 class="text-xl font-bold mb-3">Project Title</h3>
        <p class="text-gray-600 dark:text-gray-300 mb-4">Project description...</p>
        <div class="flex flex-wrap gap-2 mb-4">
            <!-- Technology badges -->
        </div>
        <div class="flex space-x-4">
            <!-- Links -->
        </div>
    </div>
</div>
```

### Adding New Skills
Update the skills section with your technologies:

```html
<div class="skill-badge bg-color-50 dark:bg-color-900/20 text-color-700 dark:text-color-300 px-3 py-2 rounded-lg text-center">
    Skill Name
</div>
```

## 📧 Contact Form Integration

The contact form currently simulates submission. To integrate with a real backend:

1. **Replace the simulation in `main.js`**:
   ```javascript
   async function submitContactForm(data) {
       const response = await fetch('/api/contact', {
           method: 'POST',
           headers: {
               'Content-Type': 'application/json',
           },
           body: JSON.stringify(data)
       });
       return response.json();
   }
   ```

2. **Popular backend options**:
   - **Netlify Forms**: Add `netlify` attribute to form
   - **Formspree**: Use Formspree endpoint
   - **EmailJS**: Client-side email service
   - **Custom API**: Node.js/Python backend

## 🚀 Deployment

### GitHub Pages
1. Push code to GitHub repository
2. Go to Settings > Pages
3. Select source branch (main/master)
4. Access via `https://username.github.io/repository-name`

### Netlify
1. Connect GitHub repository
2. Deploy automatically on push
3. Custom domain support available

### Vercel
1. Import from GitHub
2. Automatic deployments
3. Serverless functions support

### Traditional Hosting
1. Upload files via FTP/SFTP
2. Point domain to hosting directory
3. Ensure proper file permissions

## 🔧 Browser Support

- **Chrome**: 80+
- **Firefox**: 75+
- **Safari**: 13+
- **Edge**: 80+
- **Mobile**: iOS Safari 13+, Chrome Mobile 80+

## 📱 PWA Features

The website includes Progressive Web App capabilities:

- **Offline Access**: Core content available without internet
- **App-like Experience**: Can be installed on mobile devices
- **Background Sync**: Form submissions sync when online
- **Fast Loading**: Cached resources for quick access

## 🎯 Performance Optimizations

- **Lazy Loading**: Images load as needed
- **CSS/JS Minification**: Reduced file sizes
- **Efficient Animations**: GPU-accelerated transforms
- **Critical CSS**: Above-the-fold styling prioritized
- **Resource Hints**: Preload important assets

## 🧪 Testing

### Manual Testing Checklist
- [ ] Responsive design on various screen sizes
- [ ] Dark mode toggle functionality
- [ ] Form validation and submission
- [ ] Navigation smooth scrolling
- [ ] All animations working properly
- [ ] Cross-browser compatibility
- [ ] Accessibility features

### Automated Testing
Consider adding:
- Lighthouse audits for performance
- Cross-browser testing tools
- Accessibility testing tools

## 🤝 Contributing

This is a personal portfolio template. Feel free to:
1. Fork the repository
2. Customize for your needs
3. Submit improvements via pull requests
4. Share with others who might benefit

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues or have questions:
1. Check the browser console for errors
2. Ensure all files are properly linked
3. Test in different browsers
4. Check network connectivity for external resources

## 🙏 Acknowledgments

- **Tailwind CSS**: For the excellent utility framework
- **AOS Library**: For smooth scroll animations
- **Font Awesome**: For beautiful icons
- **Inter Font**: For clean typography
- **Inspiration**: Various portfolio designs and modern web practices

## 📞 Contact

**Deabashis Sarker Tamal**
- Email: me@dsttamal.me
- LinkedIn: [Your LinkedIn Profile]
- GitHub: [Your GitHub Profile]
- Location: Dhaka, Bangladesh

---

Built with ❤️ using modern web technologies. Showcasing the future of IoT, Robotics, and AI innovation.
