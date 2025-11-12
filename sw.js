// Service Worker for Portfolio Website
const CACHE_NAME = 'dst-portfolio-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/css/style.css',
    '/js/main.js',
    '/assets/resume.pdf',
    'https://cdn.tailwindcss.com',
    'https://unpkg.com/aos@2.3.1/dist/aos.css',
    'https://unpkg.com/aos@2.3.1/dist/aos.js',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css',
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap'
];

// Install event - cache resources
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
            .catch(error => {
                console.log('Cache failed:', error);
            })
    );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Return cached version or fetch from network
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
            .catch(() => {
                // If both cache and network fail, return offline page
                if (event.request.destination === 'document') {
                    return caches.match('/offline.html');
                }
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Background sync for form submissions
self.addEventListener('sync', event => {
    if (event.tag === 'contact-form-sync') {
        event.waitUntil(syncContactForm());
    }
});

async function syncContactForm() {
    // Handle offline form submissions when back online
    try {
        const formData = await getStoredFormData();
        if (formData) {
            await submitContactForm(formData);
            await clearStoredFormData();
        }
    } catch (error) {
        console.log('Sync failed:', error);
    }
}

async function getStoredFormData() {
    return new Promise((resolve) => {
        // Get stored form data from IndexedDB or localStorage
        const data = localStorage.getItem('offline-contact-form');
        resolve(data ? JSON.parse(data) : null);
    });
}

async function submitContactForm(data) {
    // Submit form data to server
    const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    });
    
    if (!response.ok) {
        throw new Error('Form submission failed');
    }
    
    return response.json();
}

async function clearStoredFormData() {
    localStorage.removeItem('offline-contact-form');
}

// Push notification handling
self.addEventListener('push', event => {
    const options = {
        body: event.data ? event.data.text() : 'New update available!',
        icon: '/assets/icon-192x192.png',
        badge: '/assets/badge-72x72.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'View Portfolio',
                icon: '/assets/icon-explore.png'
            },
            {
                action: 'close',
                title: 'Close',
                icon: '/assets/icon-close.png'
            }
        ]
    };

    event.waitUntil(
        self.registration.showNotification('DST Portfolio', options)
    );
});

// Notification click handling
self.addEventListener('notificationclick', event => {
    event.notification.close();

    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/')
        );
    } else if (event.action === 'close') {
        // Just close the notification
        return;
    } else {
        // Default action
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Message handling from main thread
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

// Periodic background sync (if supported)
self.addEventListener('periodicsync', event => {
    if (event.tag === 'portfolio-update') {
        event.waitUntil(checkForUpdates());
    }
});

async function checkForUpdates() {
    try {
        // Check for portfolio updates
        const response = await fetch('/api/version');
        const data = await response.json();
        
        // Compare version and update cache if needed
        const currentVersion = await getCachedVersion();
        if (data.version !== currentVersion) {
            await updateCache();
            await setCachedVersion(data.version);
        }
    } catch (error) {
        console.log('Update check failed:', error);
    }
}

async function getCachedVersion() {
    return localStorage.getItem('portfolio-version') || '1.0.0';
}

async function setCachedVersion(version) {
    localStorage.setItem('portfolio-version', version);
}

async function updateCache() {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(urlsToCache);
}

// Handle offline analytics
self.addEventListener('fetch', event => {
    if (event.request.url.includes('analytics') || event.request.url.includes('tracking')) {
        event.respondWith(
            fetch(event.request).catch(() => {
                // Store analytics data for later sync
                storeOfflineAnalytics(event.request);
                return new Response('', { status: 200 });
            })
        );
    }
});

function storeOfflineAnalytics(request) {
    // Store analytics data in IndexedDB for later sync
    const analyticsData = {
        url: request.url,
        timestamp: Date.now(),
        userAgent: self.navigator.userAgent
    };
    
    // Store in IndexedDB (simplified version)
    localStorage.setItem(
        `offline-analytics-${Date.now()}`,
        JSON.stringify(analyticsData)
    );
}
