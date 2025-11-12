# cPanel Deployment Instructions for DST Portfolio

## 🚀 **Step-by-Step cPanel Deployment Guide**

### **Prerequisites**
- ✅ cPanel hosting account with file manager access
- ✅ Domain name configured
- ✅ Portfolio files ready for upload

---

## **Method 1: File Manager Upload (Recommended)**

### **Step 1: Access cPanel File Manager**
1. Log into your cPanel account
2. Navigate to **Files** section
3. Click on **File Manager**
4. Go to `public_html` folder (this is your website's root directory)

### **Step 2: Clean the Directory**
```bash
# Remove default files if present
- Delete: index.html (if exists)
- Delete: cgi-bin folder (if not needed)
- Keep: .htaccess file (if exists)
```

### **Step 3: Upload Portfolio Files**
1. **Select files to upload:**
   ```
   ✅ index.html
   ✅ css/ folder (with style.css)
   ✅ js/ folder (with main.js)
   ✅ assets/ folder (with resume.pdf)
   ✅ manifest.json
   ✅ sw.js
   ✅ offline.html
   ```

2. **Upload Methods:**
   - **Option A**: Drag and drop files directly into File Manager
   - **Option B**: Use "Upload" button in File Manager
   - **Option C**: Create ZIP file and extract in cPanel

### **Step 4: Verify File Structure**
Your `public_html` should look like:
```
public_html/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   └── resume.pdf
├── manifest.json
├── sw.js
├── offline.html
└── .htaccess (optional)
```

---

## **Method 2: FTP Upload**

### **Step 1: Get FTP Credentials**
In cPanel, go to **Files** → **FTP Accounts**
- **Server**: your-domain.com or ftp.your-domain.com
- **Username**: your-ftp-username
- **Password**: your-ftp-password
- **Port**: 21 (or 22 for SFTP)

### **Step 2: Connect via FTP Client**
Use any FTP client (FileZilla, WinSCP, etc.):
```
Host: ftp.yourdomain.com
Username: your-username
Password: your-password
Port: 21
```

### **Step 3: Upload Files**
1. Navigate to `/public_html/` on server
2. Upload all portfolio files maintaining folder structure

---

## **Method 3: Git Deployment (Advanced)**

### **Step 1: Enable Git in cPanel**
1. Go to **Software** → **Git Version Control**
2. Click **Create** new repository
3. Set repository path to `public_html`

### **Step 2: Connect to GitHub**
```bash
# In cPanel Terminal or Git interface
git remote add origin https://github.com/yourusername/portfolio.git
git pull origin main
```

---

## **🔧 cPanel Configuration**

### **1. Create .htaccess File**
Create `.htaccess` in `public_html` with:

```apache
# Portfolio Website Configuration

# Enable GZIP Compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE text/javascript
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE image/x-icon
    AddOutputFilterByType DEFLATE image/svg+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/x-font
    AddOutputFilterByType DEFLATE application/x-font-truetype
    AddOutputFilterByType DEFLATE application/x-font-ttf
    AddOutputFilterByType DEFLATE application/x-font-otf
    AddOutputFilterByType DEFLATE application/x-font-opentype
    AddOutputFilterByType DEFLATE application/x-font-woff
    AddOutputFilterByType DEFLATE application/font-woff
    AddOutputFilterByType DEFLATE application/font-woff2
</IfModule>

# Browser Caching
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
    ExpiresByType application/pdf "access plus 1 year"
    ExpiresByType text/html "access plus 1 day"
</IfModule>

# Security Headers
<IfModule mod_headers.c>
    Header always set X-Content-Type-Options nosniff
    Header always set X-Frame-Options DENY
    Header always set X-XSS-Protection "1; mode=block"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
    Header always set Permissions-Policy "geolocation=(), microphone=(), camera=()"
</IfModule>

# Service Worker Configuration
<Files "sw.js">
    Header set Service-Worker-Allowed "/"
    Header set Cache-Control "no-cache, no-store, must-revalidate"
</Files>

# Manifest File
<Files "manifest.json">
    Header set Content-Type "application/manifest+json"
</Files>

# Error Pages (Optional)
ErrorDocument 404 /offline.html

# Redirect HTTP to HTTPS (if SSL is enabled)
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Remove .html extension from URLs
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^([^\.]+)$ $1.html [NC,L]
```

### **2. Set Custom Error Pages**
In cPanel:
1. Go to **Advanced** → **Error Pages**
2. Set 404 error to redirect to `/offline.html`

### **3. Enable SSL Certificate**
1. Go to **Security** → **SSL/TLS**
2. Enable **Let's Encrypt** free SSL
3. Force HTTPS redirects

---

## **📧 Contact Form Configuration**

### **Option 1: PHP Contact Form (Recommended for cPanel)**

Create `contact.php` in `public_html`:

```php
<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    $name = htmlspecialchars($input['name'] ?? '');
    $email = filter_var($input['email'] ?? '', FILTER_VALIDATE_EMAIL);
    $subject = htmlspecialchars($input['subject'] ?? '');
    $message = htmlspecialchars($input['message'] ?? '');
    
    if ($name && $email && $subject && $message) {
        $to = 'me@dsttamal.me';
        $email_subject = "Portfolio Contact: " . $subject;
        $email_body = "
        Name: $name
        Email: $email
        Subject: $subject
        
        Message:
        $message
        ";
        
        $headers = "From: $email\r\n";
        $headers .= "Reply-To: $email\r\n";
        $headers .= "X-Mailer: PHP/" . phpversion();
        
        if (mail($to, $email_subject, $email_body, $headers)) {
            echo json_encode(['success' => true, 'message' => 'Email sent successfully']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Email sending failed']);
        }
    } else {
        echo json_encode(['success' => false, 'message' => 'Invalid input data']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
}
?>
```

### **Update JavaScript to Use PHP Endpoint:**

In `js/main.js`, replace the `simulateFormSubmission` method:

```javascript
async function submitContactForm(data) {
    const response = await fetch('/contact.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    });
    
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    
    return response.json();
}
```

---

## **🔍 Testing & Verification**

### **1. Test Your Website**
- Visit: `https://yourdomain.com`
- Check all sections load properly
- Test dark mode toggle
- Verify contact form works
- Test mobile responsiveness

### **2. Performance Testing**
- Use Google PageSpeed Insights
- Test with GTmetrix
- Verify PWA functionality

### **3. SEO Verification**
- Check meta tags are loaded
- Verify Open Graph tags
- Test social media sharing

---

## **⚡ Performance Optimization for cPanel**

### **1. Enable CloudFlare (if available)**
1. In cPanel, look for CloudFlare
2. Enable CDN and caching
3. Configure security settings

### **2. Optimize Images**
- Compress images before upload
- Use WebP format if supported
- Implement lazy loading

### **3. Minify Assets**
Create minified versions of CSS/JS:
```bash
# Use online tools or build process
- style.min.css
- main.min.js
```

---

## **🛠️ Common cPanel Issues & Solutions**

### **Issue 1: Files Not Uploading**
**Solution:**
- Check file size limits in cPanel
- Verify disk space quota
- Try uploading smaller batches

### **Issue 2: 500 Internal Server Error**
**Solution:**
- Check .htaccess syntax
- Verify file permissions (644 for files, 755 for folders)
- Check error logs in cPanel

### **Issue 3: Email Not Working**
**Solution:**
- Verify email account exists in cPanel
- Check spam folders
- Test with simple mail() function

### **Issue 4: SSL Issues**
**Solution:**
- Force HTTPS in .htaccess
- Verify SSL certificate installation
- Update all internal links to HTTPS

---

## **📱 Post-Deployment Checklist**

### **Functionality Test:**
- [ ] Website loads correctly
- [ ] All navigation links work
- [ ] Dark mode toggle functions
- [ ] Contact form submits successfully
- [ ] Resume download works
- [ ] Mobile view displays properly
- [ ] PWA features work (offline mode)

### **Performance Test:**
- [ ] Page load speed < 3 seconds
- [ ] Images load properly
- [ ] CSS/JS files load without errors
- [ ] GZIP compression active

### **SEO Test:**
- [ ] Meta tags present
- [ ] Open Graph tags working
- [ ] SSL certificate active
- [ ] Proper URL structure

---

## **🎯 Final Steps**

1. **Update DNS** (if needed):
   - Point A record to your hosting IP
   - Add CNAME for www subdomain

2. **Submit to Search Engines**:
   - Google Search Console
   - Bing Webmaster Tools

3. **Monitor & Maintain**:
   - Set up Google Analytics
   - Monitor uptime
   - Regular backups

---

## **📞 Support Resources**

- **cPanel Documentation**: docs.cpanel.net
- **Hosting Provider Support**: Contact your hosting company
- **Community Forums**: cPanel community forums
- **Video Tutorials**: YouTube cPanel tutorials

Your portfolio is now ready for professional deployment on cPanel hosting! 🚀
