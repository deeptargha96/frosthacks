
// API base (when opened as file:// use localhost)
const API_BASE = (location.protocol === 'file:') ? 'http://localhost:3000' : '';

// Mock Data (providers stay mock for now)
const mockTasks = [
    {
        id: 1,
        title: "Fix leaking kitchen sink",
        category: "Repair",
        location: "Downtown, 0.5 mi",
        description: "My kitchen sink has been leaking for a few days. Need someone to come and fix it ASAP.",
        budget: 75,
        username: "Sarah M.",
        timestamp: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
        isNew: false
    },
    {
        id: 2,
        title: "Math tutoring for high school student",
        category: "Tutoring",
        location: "Midtown, 1.2 mi",
        description: "Looking for an experienced tutor to help my daughter with calculus. 2 hours per week.",
        budget: 120,
        username: "John D.",
        timestamp: new Date(Date.now() - 1000 * 60 * 120), // 2 hours ago
        isNew: false
    },
    {
        id: 3,
        title: "Logo design for small business",
        category: "Design",
        location: "Uptown, 2.1 mi",
        description: "Need a modern, professional logo for my new coffee shop. Prefer minimalist style.",
        budget: 200,
        username: "Mike T.",
        timestamp: new Date(Date.now() - 1000 * 60 * 180), // 3 hours ago
        isNew: false
    },
    {
        id: 4,
        title: "Deep cleaning for 2-bedroom apartment",
        category: "Cleaning",
        location: "Eastside, 0.8 mi",
        description: "Moving out soon and need a thorough cleaning. Kitchen, bathrooms, and all rooms.",
        budget: 150,
        username: "Emma L.",
        timestamp: new Date(Date.now() - 1000 * 60 * 240), // 4 hours ago
        isNew: false
    },
    {
        id: 5,
        title: "Install smart home security system",
        category: "Tech",
        location: "Westside, 1.5 mi",
        description: "Purchased a Ring security system. Need help with installation and setup.",
        budget: 100,
        username: "David P.",
        timestamp: new Date(Date.now() - 1000 * 60 * 300), // 5 hours ago
        isNew: false
    },
    {
        id: 6,
        title: "Repair broken fence in backyard",
        category: "Repair",
        location: "Northside, 3.0 mi",
        description: "A few panels of my wooden fence fell during the storm. Need repair or replacement.",
        budget: 250,
        username: "Lisa K.",
        timestamp: new Date(Date.now() - 1000 * 60 * 360), // 6 hours ago
        isNew: false
    },
    {
        id: 7,
        title: "Spanish language tutoring",
        category: "Tutoring",
        location: "Downtown, 0.3 mi",
        description: "Want to learn conversational Spanish for an upcoming trip. Beginner level.",
        budget: 90,
        username: "Alex R.",
        timestamp: new Date(Date.now() - 1000 * 60 * 420), // 7 hours ago
        isNew: false
    },
    {
        id: 8,
        title: "Website redesign consultation",
        category: "Design",
        location: "Midtown, 1.8 mi",
        description: "Looking for advice on redesigning my business website. Need a modern look.",
        budget: 175,
        username: "Rachel W.",
        timestamp: new Date(Date.now() - 1000 * 60 * 480), // 8 hours ago
        isNew: false
    }
];

const mockProviders = [
    {
        id: 1,
        name: "James Martinez",
        avatar: "👨‍🔧",
        skill: "Home Repair Specialist",
        category: "Repair",
        rating: 4.9,
        reviews: 127,
        hourlyRate: 45,
        location: "Downtown",
        verified: true,
        responseTime: "< 1 hour",
        completionRate: 98,
        jobsCompleted: 243,
        bio: "Professional handyman with 10+ years of experience in residential repairs. Specializing in plumbing, electrical work, and general maintenance.",
        skills: ["Plumbing", "Electrical", "Carpentry", "Drywall", "Painting"],
        ratingBreakdown: { 5: 102, 4: 18, 3: 5, 2: 2, 1: 0 },
        recentReviews: [
            { author: "Sarah M.", rating: 5, text: "Fixed my sink quickly and professionally. Highly recommend!" },
            { author: "Tom B.", rating: 5, text: "Great work on electrical repairs. Very knowledgeable." },
            { author: "Linda S.", rating: 4, text: "Good service, arrived on time and fixed everything." }
        ]
    },
    {
        id: 2,
        name: "Dr. Emily Chen",
        avatar: "👩‍🏫",
        skill: "Math & Science Tutor",
        category: "Tutoring",
        rating: 5.0,
        reviews: 89,
        hourlyRate: 60,
        location: "Midtown",
        verified: true,
        responseTime: "< 2 hours",
        completionRate: 100,
        jobsCompleted: 156,
        bio: "PhD in Mathematics with 8 years of tutoring experience. Specialized in high school and college-level math and science.",
        skills: ["Calculus", "Algebra", "Physics", "Chemistry", "SAT Prep"],
        ratingBreakdown: { 5: 89, 4: 0, 3: 0, 2: 0, 1: 0 },
        recentReviews: [
            { author: "John D.", rating: 5, text: "My daughter's grades improved significantly! Amazing tutor." },
            { author: "Maria G.", rating: 5, text: "Very patient and explains concepts clearly." },
            { author: "Robert K.", rating: 5, text: "Best tutor we've ever had. Worth every penny." }
        ]
    },
    {
        id: 3,
        name: "Alex Rivera",
        avatar: "🎨",
        skill: "Graphic Designer",
        category: "Design",
        rating: 4.8,
        reviews: 104,
        hourlyRate: 55,
        location: "Uptown",
        verified: true,
        responseTime: "< 3 hours",
        completionRate: 96,
        jobsCompleted: 189,
        bio: "Creative designer with expertise in branding, logos, and web design. 7 years of professional experience.",
        skills: ["Logo Design", "Branding", "Web Design", "Illustration", "UI/UX"],
        ratingBreakdown: { 5: 88, 4: 12, 3: 3, 2: 1, 1: 0 },
        recentReviews: [
            { author: "Mike T.", rating: 5, text: "Created an amazing logo for my business. Very talented!" },
            { author: "Jennifer L.", rating: 5, text: "Professional and creative. Great communication." },
            { author: "Steve W.", rating: 4, text: "Good work, took a bit longer than expected but worth it." }
        ]
    },
    {
        id: 4,
        name: "Maria Santos",
        avatar: "🧹",
        skill: "Professional Cleaner",
        category: "Cleaning",
        rating: 4.9,
        reviews: 156,
        hourlyRate: 35,
        location: "Eastside",
        verified: true,
        responseTime: "< 1 hour",
        completionRate: 99,
        jobsCompleted: 312,
        bio: "Experienced cleaning professional offering residential and commercial cleaning services. Attention to detail guaranteed.",
        skills: ["Deep Cleaning", "Move-out Cleaning", "Office Cleaning", "Eco-friendly Products"],
        ratingBreakdown: { 5: 142, 4: 10, 3: 3, 2: 1, 1: 0 },
        recentReviews: [
            { author: "Emma L.", rating: 5, text: "Spotless! My apartment has never looked better." },
            { author: "David M.", rating: 5, text: "Very thorough and professional. Highly recommend!" },
            { author: "Karen P.", rating: 5, text: "Great attention to detail. Will definitely hire again." }
        ]
    },
    {
        id: 5,
        name: "Ryan Thompson",
        avatar: "💻",
        skill: "Tech Support Specialist",
        category: "Tech",
        rating: 4.7,
        reviews: 93,
        hourlyRate: 50,
        location: "Westside",
        verified: true,
        responseTime: "< 2 hours",
        completionRate: 95,
        jobsCompleted: 178,
        bio: "IT professional specializing in smart home setup, computer repair, and network troubleshooting.",
        skills: ["Smart Home Setup", "Computer Repair", "Network Setup", "Data Recovery", "Virus Removal"],
        ratingBreakdown: { 5: 76, 4: 13, 3: 3, 2: 1, 1: 0 },
        recentReviews: [
            { author: "David P.", rating: 5, text: "Set up my entire smart home system perfectly!" },
            { author: "Amy R.", rating: 5, text: "Fixed my computer issues quickly. Very knowledgeable." },
            { author: "Mark J.", rating: 4, text: "Good service, a bit pricey but got the job done." }
        ]
    },
    {
        id: 6,
        name: "Carlos Hernandez",
        avatar: "🔨",
        skill: "Carpenter & Builder",
        category: "Repair",
        rating: 4.8,
        reviews: 78,
        hourlyRate: 48,
        location: "Northside",
        verified: true,
        responseTime: "< 4 hours",
        completionRate: 97,
        jobsCompleted: 145,
        bio: "Master carpenter with expertise in custom woodwork, furniture repair, and home renovations.",
        skills: ["Carpentry", "Furniture Repair", "Deck Building", "Cabinet Installation", "Woodworking"],
        ratingBreakdown: { 5: 65, 4: 10, 3: 2, 2: 1, 1: 0 },
        recentReviews: [
            { author: "Lisa K.", rating: 5, text: "Built a beautiful deck. Excellent craftsmanship!" },
            { author: "Paul T.", rating: 5, text: "Very skilled and professional. Highly recommend." },
            { author: "Nancy W.", rating: 4, text: "Good work, communication could be better." }
        ]
    },
    {
        id: 7,
        name: "Sofia Rodriguez",
        avatar: "📚",
        skill: "Language Tutor",
        category: "Tutoring",
        rating: 4.9,
        reviews: 112,
        hourlyRate: 40,
        location: "Downtown",
        verified: true,
        responseTime: "< 1 hour",
        completionRate: 99,
        jobsCompleted: 224,
        bio: "Native Spanish speaker offering language tutoring for all levels. Also teach French and English.",
        skills: ["Spanish", "French", "English", "Conversational Practice", "Business Language"],
        ratingBreakdown: { 5: 102, 4: 8, 3: 2, 2: 0, 1: 0 },
        recentReviews: [
            { author: "Alex R.", rating: 5, text: "Making great progress with Spanish! Very patient teacher." },
            { author: "Jessica M.", rating: 5, text: "Excellent tutor, makes learning fun and engaging." },
            { author: "Brian K.", rating: 5, text: "Helped me prepare for my trip to Spain. Fantastic!" }
        ]
    },
    {
        id: 8,
        name: "Nina Patel",
        avatar: "🖌️",
        skill: "Interior Designer",
        category: "Design",
        rating: 4.8,
        reviews: 67,
        hourlyRate: 65,
        location: "Midtown",
        verified: true,
        responseTime: "< 3 hours",
        completionRate: 96,
        jobsCompleted: 98,
        bio: "Creative interior designer specializing in modern and contemporary spaces. Transform your home with style.",
        skills: ["Interior Design", "Space Planning", "Color Consultation", "Furniture Selection", "Home Staging"],
        ratingBreakdown: { 5: 56, 4: 9, 3: 1, 2: 1, 1: 0 },
        recentReviews: [
            { author: "Rachel W.", rating: 5, text: "Transformed my living room! Love the new look." },
            { author: "Michael S.", rating: 5, text: "Great eye for design. Very professional." },
            { author: "Laura B.", rating: 4, text: "Good design ideas, a bit over budget but happy with results." }
        ]
    },
    {
        id: 9,
        name: "Kevin Brown",
        avatar: "🔌",
        skill: "Electrician",
        category: "Repair",
        rating: 4.7,
        reviews: 141,
        hourlyRate: 55,
        location: "Eastside",
        verified: false,
        responseTime: "< 4 hours",
        completionRate: 94,
        jobsCompleted: 267,
        bio: "Licensed electrician with 12 years of experience. Residential and commercial electrical services.",
        skills: ["Electrical Repairs", "Wiring", "Lighting Installation", "Panel Upgrades", "Outlets & Switches"],
        ratingBreakdown: { 5: 110, 4: 22, 3: 7, 2: 2, 1: 0 },
        recentReviews: [
            { author: "Chris D.", rating: 5, text: "Fixed electrical issues safely and efficiently." },
            { author: "Diane F.", rating: 4, text: "Competent electrician, got the job done." },
            { author: "Greg H.", rating: 5, text: "Very professional and knowledgeable." }
        ]
    },
    {
        id: 10,
        name: "Amanda White",
        avatar: "🧼",
        skill: "Cleaning Specialist",
        category: "Cleaning",
        rating: 4.8,
        reviews: 134,
        hourlyRate: 38,
        location: "Westside",
        verified: true,
        responseTime: "< 2 hours",
        completionRate: 98,
        jobsCompleted: 289,
        bio: "Detail-oriented cleaning professional. Specializing in post-construction and move-in/move-out cleaning.",
        skills: ["Post-Construction Cleaning", "Move-in/out Cleaning", "Window Cleaning", "Carpet Cleaning"],
        ratingBreakdown: { 5: 112, 4: 18, 3: 3, 2: 1, 1: 0 },
        recentReviews: [
            { author: "Peter L.", rating: 5, text: "Amazing job on post-construction cleanup!" },
            { author: "Susan K.", rating: 5, text: "Very thorough and professional service." },
            { author: "Tom R.", rating: 4, text: "Good cleaning service, would hire again." }
        ]
    }
];

// State
let currentFilter = "All";
let tasks = [];
let providers = [...mockProviders];
let taskIdCounter = 1;
let searchQuery = "";
let roleFilter = ""; // '', 'client', 'freelancer'
let myTasksOnly = false;

// Theme
const THEME_KEY = 'theme';
function setTheme(mode) {
    document.body.classList.toggle('dark', mode === 'dark');
    try { localStorage.setItem(THEME_KEY, mode); } catch (_) {}
    updateThemeButton();
}
function updateThemeButton() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    const isDark = document.body.classList.contains('dark');
    btn.textContent = isDark ? '☀️' : '🌙';
    btn.title = isDark ? 'Light mode' : 'Dark mode';
}
function initTheme() {
    let mode = 'light';
    try {
        const stored = localStorage.getItem(THEME_KEY);
        if (stored) mode = stored;
        else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) mode = 'dark';
    } catch (_) {}
    document.body.classList.toggle('dark', mode === 'dark');
    updateThemeButton();
}

// Toast
let __toastTimer = null;
function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    if (__toastTimer) clearTimeout(__toastTimer);
    __toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

// Notifications (SSE)
let __evtSource = null;
function initNotifications() {
    try {
        const authRaw = localStorage.getItem('auth');
        if (!authRaw) return;
        const auth = JSON.parse(authRaw);
        if (!auth?.user?.id) return;
        if (typeof EventSource === 'undefined') return;
        if (__evtSource) { __evtSource.close(); }
        const API_BASE = (location.protocol === 'file:') ? 'http://localhost:3000' : '';
        __evtSource = new EventSource(`${API_BASE}/api/notifications/stream?userId=${encodeURIComponent(auth.user.id)}`);
        __evtSource.onmessage = (e) => {
            try {
                const data = JSON.parse(e.data);
                showToast(data.message || 'You have a new notification');
            } catch (_) {
                showToast('You have a new notification');
            }
        };
        __evtSource.addEventListener('notify', (e) => {
            try {
                const data = JSON.parse(e.data);
                showToast(data.message || 'New assignment received');
            } catch (_) {
                showToast('New assignment received');
            }
        });
    } catch (_) {}
}

// Utility Functions
function getTimeAgo(timestamp) {
    const now = new Date();
    const diffMs = now - timestamp;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let starsHtml = "";
    
    for (let i = 0; i < fullStars; i++) {
        starsHtml += "★";
    }
    if (hasHalfStar) {
        starsHtml += "⯨";
    }
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        starsHtml += "☆";
    }
    
    return starsHtml;
}

// Render Functions
function isOwnerTask(task) {
    try {
        const auth = JSON.parse(localStorage.getItem('auth') || '{}');
        return !!(auth.user && task.userId === auth.user.id);
    } catch (_) { return false; }
}
function renderTaskCard(task) {
    const ownerActions = isOwnerTask(task) ? `
        <div class="owner-actions">
            <button class="text-btn edit-task" data-id="${task.id}">Edit</button>
            <button class="text-btn danger delete-task" data-id="${task.id}">Delete</button>
        </div>` : '<button class="task-btn">I Can Help</button>';
    return `
        <div class="task-card" data-category="${task.category}" data-id="${task.id}">
            <div class="task-header">
                <h3 class="task-title">${task.title}</h3>
                ${task.isNew ? '<span class="task-badge">NEW</span>' : ''}
            </div>
            <div class="task-meta">
                <span class="task-category">📂 ${task.category}</span>
                <span class="task-location">📍 ${task.location}</span>
            </div>
            <p class="task-description">${task.description}</p>
            <div class="task-footer">
                <div>
                    <div class="task-budget">$${task.budget}</div>
                    <div class="task-info">Posted by ${task.username}</div>
                    <div class="task-info">${getTimeAgo(task.timestamp)}</div>
                </div>
                ${ownerActions}
            </div>
        </div>
    `;
}

function renderProviderCard(provider) {
    return `
        <div class="provider-card" data-category="${provider.category}">
            <div class="provider-avatar">${provider.avatar}</div>
            <div class="provider-name">
                ${provider.name}
                ${provider.verified ? '<span class="verified-badge" title="Verified Provider">✓</span>' : ''}
            </div>
            <p class="provider-skill">${provider.skill}</p>
            <div class="provider-rating">
                <span class="stars">${generateStars(provider.rating)}</span>
                <span class="rating-text">${provider.rating}</span>
                <span class="review-count">(${provider.reviews})</span>
            </div>
            <div class="provider-stats">
                <div class="stat">
                    <span class="stat-label">Response</span>
                    <div class="stat-value">${provider.responseTime}</div>
                </div>
                <div class="stat">
                    <span class="stat-label">Completion</span>
                    <div class="stat-value">${provider.completionRate}%</div>
                </div>
                <div class="stat">
                    <span class="stat-label">Jobs</span>
                    <div class="stat-value">${provider.jobsCompleted}</div>
                </div>
            </div>
            <div class="provider-rate">$${provider.hourlyRate}/hr</div>
            <p class="provider-location">📍 ${provider.location}</p>
            <button class="view-profile-btn" onclick="openProviderModal(${provider.id})">View Profile</button>
        </div>
    `;
}

function renderProviderModal(provider) {
    const totalReviews = Object.values(provider.ratingBreakdown).reduce((a, b) => a + b, 0);
    
    let ratingBarsHtml = "";
    for (let i = 5; i >= 1; i--) {
        const count = provider.ratingBreakdown[i] || 0;
        const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
        ratingBarsHtml += `
            <div class="rating-bar">
                <span class="rating-stars">${i} ★</span>
                <div class="bar-container">
                    <div class="bar-fill" style="width: ${percentage}%"></div>
                </div>
                <span class="rating-count">${count}</span>
            </div>
        `;
    }

    const reviewsHtml = provider.recentReviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <span class="review-author">${review.author}</span>
                <span class="review-stars">${generateStars(review.rating)}</span>
            </div>
            <p class="review-text">${review.text}</p>
        </div>
    `).join('');

    const skillsHtml = provider.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('');

    return `
        <div class="provider-modal-header">
            <div class="provider-modal-avatar">${provider.avatar}</div>
            <div class="provider-modal-info">
                <h4>
                    ${provider.name}
                    ${provider.verified ? '<span class="verified-badge" title="Verified Provider">✓</span>' : ''}
                </h4>
                <p class="provider-modal-skill">${provider.skill}</p>
                <div class="provider-rating">
                    <span class="stars">${generateStars(provider.rating)}</span>
                    <span class="rating-text">${provider.rating}</span>
                    <span class="review-count">(${provider.reviews} reviews)</span>
                </div>
            </div>
        </div>
        <div class="provider-modal-body">
            <div class="modal-section">
                <div class="modal-stats">
                    <div class="modal-stat">
                        <div class="modal-stat-value">$${provider.hourlyRate}/hr</div>
                        <div class="modal-stat-label">Hourly Rate</div>
                    </div>
                    <div class="modal-stat">
                        <div class="modal-stat-value">${provider.responseTime}</div>
                        <div class="modal-stat-label">Response Time</div>
                    </div>
                    <div class="modal-stat">
                        <div class="modal-stat-value">${provider.completionRate}%</div>
                        <div class="modal-stat-label">Completion Rate</div>
                    </div>
                </div>
            </div>
            <div class="modal-section">
                <h5>About</h5>
                <p>${provider.bio}</p>
            </div>
            <div class="modal-section">
                <h5>Skills</h5>
                <div class="skills-list">${skillsHtml}</div>
            </div>
            <div class="modal-section">
                <h5>Rating Breakdown</h5>
                <div class="rating-breakdown">${ratingBarsHtml}</div>
            </div>
            <div class="modal-section">
                <h5>Recent Reviews</h5>
                <div class="reviews-list">${reviewsHtml}</div>
            </div>
        </div>
    `;
}

// Filter and Sort Functions
function filterItems(category) {
    currentFilter = category;
    
    // Update filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
    
    // Fetch from backend using current search + category
    const cat = category === 'All' ? '' : category;
    loadTasks({ q: searchQuery, category: cat }).then(() => renderAll());
}

function sortTasks(sortBy) {
    let sortedTasks = [...tasks];
    
    switch(sortBy) {
        case 'budget-high':
            sortedTasks.sort((a, b) => b.budget - a.budget);
            break;
        case 'budget-low':
            sortedTasks.sort((a, b) => a.budget - b.budget);
            break;
        case 'recent':
        default:
            sortedTasks.sort((a, b) => b.timestamp - a.timestamp);
            break;
    }
    
    tasks = sortedTasks;
    renderTasks();
}

function sortProviders(sortBy) {
    let sortedProviders = [...providers];
    
    switch(sortBy) {
        case 'rate-high':
            sortedProviders.sort((a, b) => b.hourlyRate - a.hourlyRate);
            break;
        case 'rate-low':
            sortedProviders.sort((a, b) => a.hourlyRate - b.hourlyRate);
            break;
        case 'rating':
        default:
            sortedProviders.sort((a, b) => b.rating - a.rating);
            break;
    }
    
    providers = sortedProviders;
    renderProviders();
}

// Render All Items
function renderTasks() {
    const tasksGrid = document.getElementById('tasksGrid');
const byCategory = currentFilter === "All" 
        ? tasks 
        : tasks.filter(task => task.category === currentFilter);
    const q = searchQuery.trim().toLowerCase();
    let filteredTasks = q ? byCategory.filter(t => (t.title+" "+t.description).toLowerCase().includes(q)) : byCategory;
    // Note: myTasksOnly doesn't apply here since server already filters by userId when __viewMode === 'mine'
    tasksGrid.innerHTML = filteredTasks.map(task => renderTaskCard(task)).join('');
}

function renderProviders() {
    const providersGrid = document.getElementById('providersGrid');
    const filteredProviders = currentFilter === "All" 
        ? providers 
        : providers.filter(provider => provider.category === currentFilter);
    
    providersGrid.innerHTML = filteredProviders.map(provider => renderProviderCard(provider)).join('');
}

function renderTopRated() {
    const topRatedGrid = document.getElementById('topRatedProviders');
    const topProviders = [...providers]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 3);
    
    topRatedGrid.innerHTML = topProviders.map(provider => renderProviderCard(provider)).join('');
}

function renderAll() {
    renderTasks();
    renderProviders();
    renderTopRated();
}

// Modal Functions
function openProviderModal(providerId) {
    const provider = providers.find(p => p.id === providerId);
    if (!provider) return;
    
    const modal = document.getElementById('providerModal');
    const modalContent = document.getElementById('providerModalContent');
    
    modalContent.innerHTML = renderProviderModal(provider);
    modal.classList.add('active');
}

function closeProviderModal() {
    document.getElementById('providerModal').classList.remove('active');
}

let __editTaskId = null;
function openPostTaskModal() {
    __editTaskId = null;
    document.querySelector('#postTaskModal .modal-header h3').textContent = 'Post a New Task';
    document.querySelector('#postTaskForm button[type="submit"]').textContent = 'Post Task';
    document.getElementById('postTaskModal').classList.add('active');
}

function openEditTask(task) {
    __editTaskId = task.id;
    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskCategory').value = task.category;
    document.getElementById('taskDescription').value = task.description;
    document.getElementById('taskBudget').value = task.budget;
    document.querySelector('#postTaskModal .modal-header h3').textContent = 'Edit Task';
    document.querySelector('#postTaskForm button[type="submit"]').textContent = 'Save Changes';
    document.getElementById('postTaskModal').classList.add('active');
}

function closePostTaskModal() {
    __editTaskId = null;
    document.getElementById('postTaskModal').classList.remove('active');
    document.getElementById('postTaskForm').reset();
}

// Post Task Function (persist via backend)
async function postTask(event) {
    event.preventDefault();
    
    const title = document.getElementById('taskTitle').value;
    const category = document.getElementById('taskCategory').value;
    const description = document.getElementById('taskDescription').value;
    const budget = parseInt(document.getElementById('taskBudget').value);

    try {
        const authRaw = localStorage.getItem('auth');
        if (!authRaw) { showToast('Please log in to post'); return; }
        const auth = JSON.parse(authRaw);
        let res;
        if (__editTaskId) {
            res = await fetch(`${API_BASE}/api/tasks/${__editTaskId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${auth.token}` },
                body: JSON.stringify({ title, category, description, budget })
            });
        } else {
            res = await fetch(`${API_BASE}/api/tasks`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${auth.token}` },
                body: JSON.stringify({ title, category, description, budget })
            });
        }
        const data = await res.json().catch(()=>({}));
        if (!res.ok) {
            if (res.status === 401) throw new Error('Please log in again');
            throw new Error(data.message || `${__editTaskId ? 'Failed to save' : 'Failed to post'} (HTTP ${res.status})`);
        }
        // Reload tasks from backend so all tabs/search see it
        const cat = currentFilter === 'All' ? '' : currentFilter;
        __page = 1;
        let userId = undefined;
        if (__viewMode === 'mine') {
            userId = auth.user?.id;
        }
        await loadTasks({ q: searchQuery, category: cat, role: roleFilter, userId }, false);
        closePostTaskModal();
        renderAll();
        showToast(__editTaskId ? 'Task updated' : 'Task posted successfully');
        setTimeout(() => {
            const newTaskCard = document.querySelector('.task-card');
            if (newTaskCard) newTaskCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    } catch (e) {
        showToast(e.message || 'Something went wrong');
    }
}

function mapTaskFromServer(t) {
    return {
        id: t.id,
        title: t.title,
        category: t.category,
        location: t.location,
        description: t.description,
        budget: t.budget,
        username: t.username,
        timestamp: new Date(t.createdAt),
        isNew: false,
    };
}

let __page = 1;
let __limit = 12;
let __hasMore = false;
let __viewMode = 'all'; // 'all' | 'mine'
async function loadTasks(params = {}, append = false) {
    try {
        const query = new URLSearchParams();
        if (params.q) query.set('q', params.q);
        if (params.category) query.set('category', params.category);
        if (params.role) query.set('role', params.role);
        if (params.userId) query.set('userId', params.userId);
        query.set('page', String(params.page || __page));
        query.set('limit', String(params.limit || __limit));
        const url = `${API_BASE}/api/tasks?${query.toString()}`;
        const res = await fetch(url);
        const data = await res.json();
        const newTasks = (data.tasks || []).map(mapTaskFromServer);
        if (append) tasks = tasks.concat(newTasks); else tasks = newTasks;
        __page = data.page || 1;
        __limit = data.pageSize || __limit;
        __hasMore = (__page * __limit) < (data.total || 0);
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (loadMoreBtn) loadMoreBtn.style.display = __hasMore ? '' : 'none';
    } catch (_) {
        if (!append) tasks = [...mockTasks];
    }
}

function initials(name) {
    if (!name) return '👤';
    const parts = name.trim().split(/\s+/);
    const chars = (parts[0]?.[0] || '') + (parts[1]?.[0] || '');
    return chars.toUpperCase();
}

function initAuthUI() {
    const loginLink = document.getElementById('loginLink');
    const accountArea = document.getElementById('accountArea');
    const accountName = document.getElementById('accountName');
    const accountAvatar = document.getElementById('accountAvatar');
    const accountMenu = document.getElementById('accountMenu');
    const accountChip = document.getElementById('accountChip');
    const accountDetails = document.getElementById('accountDetails');
    const logoutBtn = document.getElementById('logoutBtn');

    const authRaw = localStorage.getItem('auth');
    if (!authRaw) {
        if (loginLink) loginLink.style.display = '';
        if (accountArea) accountArea.style.display = 'none';
        return;
    }
    try {
        const auth = JSON.parse(authRaw);
        if (loginLink) loginLink.style.display = 'none';
        if (accountArea) accountArea.style.display = '';
        if (accountName) accountName.textContent = auth.user?.name || 'Account';
        if (accountAvatar) accountAvatar.textContent = initials(auth.user?.name) || '👤';
        if (accountDetails) accountDetails.textContent = `${auth.user?.name || ''} • ${auth.user?.email || ''}`;
        if (accountChip && accountMenu) {
            accountChip.onclick = () => {
                const open = accountMenu.style.display !== 'none';
                accountMenu.style.display = open ? 'none' : '';
                accountChip.setAttribute('aria-expanded', (!open).toString());
            };
            document.addEventListener('click', (e) => {
                if (!accountArea.contains(e.target)) accountMenu.style.display = 'none';
            });
        }
        if (logoutBtn) {
            logoutBtn.onclick = () => {
                localStorage.removeItem('auth');
                showToast('Logged out');
                setTimeout(() => location.reload(), 300);
            };
        }
    } catch (_) {}
}

// Event Listeners
document.addEventListener('DOMContentLoaded', async () => {
    // Theme
    initTheme();
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) themeBtn.addEventListener('click', () => {
        const isDark = document.body.classList.contains('dark');
        setTheme(isDark ? 'light' : 'dark');
    });

    // Auth header UI
    initAuthUI();

    // Load tasks from backend and render
    __page = 1;
    await loadTasks({ q: '', category: '', role: roleFilter }, false);
    renderAll();
    
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            filterItems(btn.dataset.category);
        });
    });
    
    // Sort dropdowns
    document.getElementById('taskSort').addEventListener('change', async (e) => {
        // server-side sort
        const sort = e.target.value;
        const cat = currentFilter === 'All' ? '' : currentFilter;
        __page = 1;
        await loadTasks({ q: searchQuery, category: cat, role: roleFilter, sort }, false);
        renderAll();
    });
    
    document.getElementById('providerSort').addEventListener('change', (e) => {
        sortProviders(e.target.value);
    });
    
    // Search input
    const searchInput = document.getElementById('taskSearch');
    if (searchInput) {
        let t = null;
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value || '';
            // Debounced server fetch so categories and titles are covered
            if (t) clearTimeout(t);
            t = setTimeout(async () => {
                const cat = currentFilter === 'All' ? '' : currentFilter;
                await loadTasks({ q: searchQuery, category: cat, role: roleFilter });
                renderAll();
            }, 200);
        });
    }

    // Role filter pills
    const roleGroup = document.getElementById('roleFilter');
    if (roleGroup) {
        roleGroup.addEventListener('click', async (e) => {
            const btn = e.target.closest('.pill');
            if (!btn) return;
            roleFilter = btn.dataset.role || '';
            roleGroup.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p === btn));
            const cat = currentFilter === 'All' ? '' : currentFilter;
            await loadTasks({ q: searchQuery, category: cat, role: roleFilter });
            renderAll();
        });
    }

    // My tasks toggle
    const myTasksChk = document.getElementById('myTasksOnly');
    if (myTasksChk) {
        myTasksChk.addEventListener('change', () => {
            myTasksOnly = !!myTasksChk.checked;
            renderTasks();
        });
    }
    
    // Tabs All/Mine
    const tabs = document.getElementById('taskTabs');
    if (tabs) {
        tabs.addEventListener('click', async (e) => {
            const btn = e.target.closest('.tab-btn');
            if (!btn) return;
            tabs.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === btn));
            __viewMode = btn.dataset.view || 'all';
            const cat = currentFilter === 'All' ? '' : currentFilter;
            __page = 1;
            let userId = undefined;
            if (__viewMode === 'mine') {
                try { const auth = JSON.parse(localStorage.getItem('auth') || '{}'); userId = auth.user?.id; } catch(_){}
            }
            await loadTasks({ q: searchQuery, category: cat, role: roleFilter, userId }, false);
            renderAll();
        });
    }

    // Load more
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', async () => {
            if (!__hasMore) return;
            __page += 1;
            const cat = currentFilter === 'All' ? '' : currentFilter;
            let userId = undefined;
            if (__viewMode === 'mine') {
                try { const auth = JSON.parse(localStorage.getItem('auth') || '{}'); userId = auth.user?.id; } catch(_){}
            }
            await loadTasks({ q: searchQuery, category: cat, role: roleFilter, userId, page: __page }, true);
            renderTasks();
        });
    }

    // Post task modal
    document.getElementById('postTaskBtn').addEventListener('click', openPostTaskModal);
    document.getElementById('closePostModal').addEventListener('click', closePostTaskModal);
    document.getElementById('cancelPostTask').addEventListener('click', closePostTaskModal);
    document.getElementById('postTaskForm').addEventListener('submit', postTask);
    
    // Provider modal
    document.getElementById('closeProviderModal').addEventListener('click', closeProviderModal);
    
    // Close modals on outside click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
    
    // Handle task actions
    document.addEventListener('click', async (e) => {
        if (e.target.classList.contains('task-btn')) {
            e.target.textContent = '✓ Request Sent';
            e.target.style.background = '#6366f1';
            e.target.disabled = true;
            showToast('Request sent to client');
            return;
        }
        const editBtn = e.target.closest('.edit-task');
        const delBtn = e.target.closest('.delete-task');
        if (editBtn) {
            const id = Number(editBtn.dataset.id);
            const task = tasks.find(t => t.id === id);
            if (!task) return;
            openEditTask(task);
            return;
        }
        if (delBtn) {
            const id = Number(delBtn.dataset.id);
            if (!confirm('Delete this task?')) return;
            try {
                const auth = JSON.parse(localStorage.getItem('auth') || '{}');
                const res = await fetch(`${API_BASE}/api/tasks/${id}`, { method: 'DELETE', headers: { 'Authorization': `Bearer ${auth.token}` } });
                const data = await res.json().catch(()=>({}));
                if (!res.ok) throw new Error(data.message || 'Failed to delete');
                // reload
                const cat = currentFilter === 'All' ? '' : currentFilter;
                __page = 1;
                let userId = __viewMode === 'mine' ? (auth.user?.id) : undefined;
                await loadTasks({ q: searchQuery, category: cat, role: roleFilter, userId }, false);
                renderAll();
                showToast('Task deleted');
            } catch (err) {
                showToast(err.message || 'Delete failed');
            }
        }
    });

    // Notifications
    initNotifications();
});
