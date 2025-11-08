// CareerAI - Main JavaScript File
// Comprehensive functionality for AI-powered career coaching platform

// Global state management
let appState = {
    currentUser: {
        name: 'John Smith',
        email: 'john.smith@email.com',
        skills: {
            technical: {
                javascript: 85,
                react: 75,
                python: 60,
                nodejs: 70,
                typescript: 65
            },
            soft: {
                communication: 90,
                leadership: 80,
                problemsolving: 85,
                teamwork: 92
            }
        },
        preferences: {
            location: 'San Francisco, CA',
            salary: { min: 80000, max: 120000 },
            jobType: 'Full-time',
            remote: true
        }
    },
    applications: [
        {
            id: 'senior-frontend',
            title: 'Senior Frontend Developer',
            company: 'TechCorp Inc.',
            status: 'applied',
            appliedDate: '2024-03-12',
            matchScore: 94
        },
        {
            id: 'fullstack-dev',
            title: 'Full Stack Developer',
            company: 'Innovation Labs',
            status: 'applied',
            appliedDate: '2024-03-13',
            matchScore: 89
        },
        {
            id: 'ui-ux-engineer',
            title: 'UI Engineer',
            company: 'Design Studio',
            status: 'interview',
            interviewDate: '2024-03-15',
            matchScore: 86
        }
    ],
    resumeScore: 72,
    jobMatches: []
};

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    startAnimations();
    initializeCharts();
});

// App initialization
function initializeApp() {
    // Initialize text splitting for animations
    if (typeof Splitting !== 'undefined') {
        Splitting();
    }
    
    // Setup background animation
    setupBackgroundAnimation();
    
    // Initialize resume analyzer
    initializeResumeAnalyzer();
    
    // Load job matches
    generateJobMatches();
    
    // Setup scroll animations
    setupScrollAnimations();
    
    console.log('CareerAI platform initialized successfully');
}

// Background animation using p5.js
function setupBackgroundAnimation() {
    if (typeof p5 === 'undefined') return;
    
    new p5(function(p) {
        let particles = [];
        let numParticles = 50;
        
        p.setup = function() {
            let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('background-animation');
            canvas.style('position', 'fixed');
            canvas.style('top', '0');
            canvas.style('left', '0');
            canvas.style('z-index', '-1');
            
            // Initialize particles
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(2, 6),
                    opacity: p.random(0.1, 0.3)
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            
            // Update and draw particles
            for (let particle of particles) {
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle
                p.fill(255, 255, 255, particle.opacity * 255);
                p.noStroke();
                p.circle(particle.x, particle.y, particle.size);
            }
            
            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    let dist = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    if (dist < 100) {
                        let alpha = p.map(dist, 0, 100, 0.1, 0);
                        p.stroke(255, 255, 255, alpha * 255);
                        p.strokeWeight(1);
                        p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    }
                }
            }
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    });
}

// Resume analyzer functionality
function initializeResumeAnalyzer() {
    // Simulate resume analysis
    updateResumeScore(appState.resumeScore);
}

function handleResumeUpload() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.pdf,.doc,.docx';
    
    fileInput.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            // Show upload progress
            showUploadProgress();
            
            // Simulate analysis after 2 seconds
            setTimeout(() => {
                document.getElementById('resume-preview').classList.remove('hidden');
                updateResumeScore(Math.min(100, appState.resumeScore + Math.random() * 10));
                hideUploadProgress();
                showNotification('Resume uploaded and analyzed successfully!', 'success');
            }, 2000);
        }
    };
    
    fileInput.click();
}

function removeResume() {
    document.getElementById('resume-preview').classList.add('hidden');
    updateResumeScore(0);
    showNotification('Resume removed', 'info');
}

function updateResumeScore(score) {
    appState.resumeScore = Math.round(score);
    
    // Update circular progress
    const circle = document.getElementById('score-circle');
    const text = document.getElementById('score-text');
    
    if (circle && text) {
        const circumference = 2 * Math.PI * 50; // radius = 50
        const offset = circumference - (score / 100) * circumference;
        
        anime({
            targets: circle,
            'stroke-dashoffset': offset,
            duration: 1000,
            easing: 'easeOutCubic'
        });
        
        anime({
            targets: text,
            innerHTML: [parseInt(text.textContent), score],
            duration: 1000,
            round: 1,
            easing: 'easeOutCubic'
        });
    }
    
    // Update skill bars
    updateSkillBars();
}

function updateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar');
    skillBars.forEach((bar, index) => {
        const targetWidth = bar.style.width || '70%';
        anime({
            targets: bar,
            width: targetWidth,
            duration: 1000,
            delay: index * 100,
            easing: 'easeOutCubic'
        });
    });
}

// Job search functionality
function searchJobs() {
    const resultsCount = document.getElementById('results-count');
    const currentCount = parseInt(resultsCount.textContent);
    
    // Simulate search with loading animation
    showLoadingState();
    
    setTimeout(() => {
        const newCount = Math.floor(Math.random() * 500) + 800;
        anime({
            targets: resultsCount,
            innerHTML: [currentCount, newCount],
            duration: 1000,
            round: 1,
            easing: 'easeOutCubic'
        });
        hideLoadingState();
        showNotification('Search completed successfully!', 'success');
    }, 1500);
}

function generateJobMatches() {
    appState.jobMatches = [
        {
            id: 'frontend-dev',
            title: 'Frontend Developer',
            company: 'TechCorp Inc.',
            location: 'San Francisco, CA',
            salary: '$75,000 - $95,000',
            type: 'Remote',
            matchScore: 92,
            skills: ['React', 'JavaScript', 'CSS'],
            description: 'Join our innovative team to build cutting-edge web applications.'
        },
        {
            id: 'fullstack-dev',
            title: 'Full Stack Developer',
            company: 'Innovation Labs',
            location: 'New York, NY',
            salary: '$80,000 - $110,000',
            type: 'Hybrid',
            matchScore: 88,
            skills: ['Node.js', 'React', 'MongoDB'],
            description: 'Work on exciting projects that impact millions of users.'
        },
        {
            id: 'ui-engineer',
            title: 'UI Engineer',
            company: 'Design Studio',
            location: 'Los Angeles, CA',
            salary: '$70,000 - $90,000',
            type: 'Remote',
            matchScore: 85,
            skills: ['JavaScript', 'CSS', 'Figma'],
            description: 'Create beautiful and intuitive user interfaces.'
        }
    ];
}

function applyToJob(jobId) {
    // Add to applications pipeline
    const job = appState.jobMatches.find(j => j.id === jobId);
    if (job && !appState.applications.find(a => a.id === jobId)) {
        appState.applications.push({
            id: jobId,
            title: job.title,
            company: job.company,
            status: 'applied',
            appliedDate: new Date().toISOString().split('T')[0],
            matchScore: job.matchScore
        });
        
        showNotification(`Applied to ${job.title} at ${job.company}!`, 'success');
        updateApplicationPipeline();
    }
}

function saveJob(jobId) {
    showNotification('Job saved to your favorites!', 'info');
}

function viewJobDetails(jobId) {
    const job = appState.jobMatches.find(j => j.id === jobId);
    if (job) {
        showJobModal(job);
    }
}

function showJobModal(job) {
    // Create and show job details modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4 max-h-96 overflow-y-auto">
            <div class="flex justify-between items-start mb-6">
                <div>
                    <h2 class="text-2xl font-bold text-gray-800 mb-2">${job.title}</h2>
                    <p class="text-gray-600">${job.company} • ${job.location}</p>
                </div>
                <button onclick="closeModal()" class="text-gray-400 hover:text-gray-600">
                    <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
                    </svg>
                </button>
            </div>
            
            <div class="mb-6">
                <div class="flex flex-wrap gap-2 mb-4">
                    ${job.skills.map(skill => `<span class="px-3 py-1 bg-teal-100 text-teal-700 text-sm rounded-full">${skill}</span>`).join('')}
                </div>
                <div class="grid grid-cols-2 gap-4 mb-4">
                    <div>
                        <span class="text-sm text-gray-500">Salary Range</span>
                        <div class="font-semibold text-gray-800">${job.salary}</div>
                    </div>
                    <div>
                        <span class="text-sm text-gray-500">Work Type</span>
                        <div class="font-semibold text-gray-800">${job.type}</div>
                    </div>
                </div>
                <div class="mb-4">
                    <span class="text-sm text-gray-500">Match Score</span>
                    <div class="text-3xl font-bold text-teal-600">${job.matchScore}%</div>
                </div>
            </div>
            
            <div class="mb-6">
                <h3 class="text-lg font-semibold text-gray-800 mb-3">Job Description</h3>
                <p class="text-gray-600 leading-relaxed">${job.description}</p>
            </div>
            
            <div class="flex space-x-3">
                <button onclick="applyToJob('${job.id}'); closeModal();" class="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-medium transition-colors">
                    Apply Now
                </button>
                <button onclick="saveJob('${job.id}'); closeModal();" class="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                    Save Job
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function closeModal() {
    const modal = document.querySelector('.fixed.inset-0');
    if (modal) {
        modal.remove();
    }
}

// Application pipeline management
function moveApplication(applicationId, fromStatus, toStatus) {
    const app = appState.applications.find(a => a.id === applicationId);
    if (app) {
        app.status = toStatus;
        if (toStatus === 'interview') {
            app.interviewDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        }
        updateApplicationPipeline();
        showNotification(`Application moved to ${toStatus}!`, 'success');
    }
}

function acceptOffer(applicationId) {
    showNotification('Congratulations on your new job offer!', 'success');
    // In a real app, this would trigger offer acceptance workflow
}

function updateApplicationPipeline() {
    // Update pipeline columns with current data
    const pipelineColumns = document.querySelectorAll('.pipeline-column');
    pipelineColumns.forEach(column => {
        const status = column.id.replace('-column', '');
        const apps = appState.applications.filter(a => a.status === status);
        // Update column content
    });
}

function loadMoreJobs() {
    showLoadingState();
    
    setTimeout(() => {
        // Simulate loading more jobs
        const jobResults = document.getElementById('job-results');
        const newJobCard = document.createElement('div');
        newJobCard.className = 'job-card glass-card rounded-xl p-6';
        newJobCard.innerHTML = `
            <div class="flex justify-between items-start mb-4">
                <div class="flex-1">
                    <h3 class="text-xl font-semibold text-gray-800 mb-2">Backend Developer</h3>
                    <p class="text-gray-600 mb-2">CloudTech Solutions • Seattle, WA</p>
                    <div class="flex items-center space-x-4 text-sm text-gray-500">
                        <span>$90,000 - $120,000</span>
                        <span>•</span>
                        <span>Remote</span>
                        <span>•</span>
                        <span>Full-time</span>
                    </div>
                </div>
                <div class="text-right">
                    <div class="text-2xl font-bold text-teal-600 mb-1">91%</div>
                    <div class="text-xs text-gray-500">Match Score</div>
                </div>
            </div>
            
            <div class="mb-4">
                <div class="flex flex-wrap gap-2 mb-3">
                    <span class="px-3 py-1 bg-teal-100 text-teal-700 text-sm rounded-full">Node.js</span>
                    <span class="px-3 py-1 bg-teal-100 text-teal-700 text-sm rounded-full">PostgreSQL</span>
                    <span class="px-3 py-1 bg-teal-100 text-teal-700 text-sm rounded-full">AWS</span>
                    <span class="px-3 py-1 bg-teal-100 text-teal-700 text-sm rounded-full">Docker</span>
                </div>
                <p class="text-gray-600 text-sm leading-relaxed">
                    Build scalable backend systems for cloud-based applications. Work with cutting-edge technologies and a talented team.
                </p>
            </div>
            
            <div class="flex justify-between items-center">
                <div class="flex items-center space-x-4">
                    <span class="text-sm text-green-600 font-medium">✓ Easy Apply</span>
                    <span class="text-sm text-gray-500">Posted 1 day ago</span>
                </div>
                <div class="flex space-x-3">
                    <button onclick="saveJob('backend-dev')" class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
                        Save
                    </button>
                    <button onclick="applyToJob('backend-dev')" class="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors">
                        Apply Now
                    </button>
                </div>
            </div>
        `;
        
        jobResults.appendChild(newJobCard);
        
        // Animate new card
        anime({
            targets: newJobCard,
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 500,
            easing: 'easeOutCubic'
        });
        
        hideLoadingState();
        showNotification('More jobs loaded!', 'info');
    }, 1000);
}

// Chart initialization
function initializeCharts() {
    initializeProgressChart();
    initializeSkillsRadarChart();
    initializeSalaryTrendsChart();
}

function initializeProgressChart() {
    const chartElement = document.getElementById('progress-chart');
    if (!chartElement || typeof echarts === 'undefined') return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross'
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            axisLine: {
                lineStyle: {
                    color: '#e2e8f0'
                }
            },
            axisLabel: {
                color: '#64748b'
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: '#e2e8f0'
                }
            },
            axisLabel: {
                color: '#64748b'
            },
            splitLine: {
                lineStyle: {
                    color: '#f1f5f9'
                }
            }
        },
        series: [
            {
                name: 'Applications Sent',
                type: 'line',
                data: [12, 18, 25, 32, 28, 35, 42],
                smooth: true,
                lineStyle: {
                    color: '#319795',
                    width: 3
                },
                itemStyle: {
                    color: '#319795'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(49, 151, 149, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(49, 151, 149, 0.05)'
                        }]
                    }
                }
            },
            {
                name: 'Interviews Received',
                type: 'line',
                data: [2, 4, 6, 8, 7, 12, 15],
                smooth: true,
                lineStyle: {
                    color: '#38a169',
                    width: 3
                },
                itemStyle: {
                    color: '#38a169'
                }
            }
        ]
    };
    
    chart.setOption(option);
    
    // Make chart responsive
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

function initializeSkillsRadarChart() {
    const chartElement = document.getElementById('skills-radar-chart');
    if (!chartElement || typeof echarts === 'undefined') return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        tooltip: {},
        radar: {
            indicator: [
                { name: 'Frontend', max: 100 },
                { name: 'Backend', max: 100 },
                { name: 'Database', max: 100 },
                { name: 'DevOps', max: 100 },
                { name: 'Architecture', max: 100 },
                { name: 'Leadership', max: 100 }
            ],
            radius: '70%',
            axisLine: {
                lineStyle: {
                    color: '#e2e8f0'
                }
            },
            splitLine: {
                lineStyle: {
                    color: '#e2e8f0'
                }
            },
            splitArea: {
                show: false
            },
            axisLabel: {
                color: '#64748b',
                fontSize: 12
            }
        },
        series: [{
            name: 'Skills',
            type: 'radar',
            data: [
                {
                    value: [85, 70, 60, 55, 45, 67],
                    name: 'Current Level',
                    itemStyle: {
                        color: '#319795'
                    },
                    areaStyle: {
                        color: 'rgba(49, 151, 149, 0.3)'
                    }
                },
                {
                    value: [90, 85, 80, 75, 85, 85],
                    name: 'Target Level',
                    itemStyle: {
                        color: '#38a169'
                    },
                    areaStyle: {
                        color: 'rgba(56, 161, 105, 0.2)'
                    }
                }
            ]
        }]
    };
    
    chart.setOption(option);
    
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

function initializeSalaryTrendsChart() {
    const chartElement = document.getElementById('salary-trends-chart');
    if (!chartElement || typeof echarts === 'undefined') return;
    
    const chart = echarts.init(chartElement);
    
    const option = {
        tooltip: {
            trigger: 'axis',
            formatter: function(params) {
                return params[0].name + '<br/>' +
                       'Average Salary: $' + params[0].value + 'k';
            }
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['2020', '2021', '2022', '2023', '2024'],
            axisLine: {
                lineStyle: {
                    color: '#e2e8f0'
                }
            },
            axisLabel: {
                color: '#64748b'
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: '#e2e8f0'
                }
            },
            axisLabel: {
                color: '#64748b',
                formatter: '${value}k'
            },
            splitLine: {
                lineStyle: {
                    color: '#f1f5f9'
                }
            }
        },
        series: [{
            name: 'Average Salary',
            type: 'bar',
            data: [95, 102, 110, 118, 125],
            itemStyle: {
                color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [{
                        offset: 0, color: '#319795'
                    }, {
                        offset: 1, color: '#38a169'
                    }]
                }
            },
            emphasis: {
                itemStyle: {
                    color: '#2c7a7b'
                }
            }
        }]
    };
    
    chart.setOption(option);
    
    window.addEventListener('resize', () => {
        chart.resize();
    });
}

// Animation and UI effects
function startAnimations() {
    // Animate hero text
    if (typeof Splitting !== 'undefined') {
        const splittingText = document.querySelector('[data-splitting]');
        if (splittingText) {
            anime({
                targets: splittingText.querySelectorAll('.char'),
                opacity: [0, 1],
                translateY: [50, 0],
                delay: anime.stagger(50),
                duration: 800,
                easing: 'easeOutCubic'
            });
        }
    }
    
    // Animate cards on load
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach((card, index) => {
        anime({
            targets: card,
            opacity: [0, 1],
            translateY: [30, 0],
            delay: index * 100,
            duration: 600,
            easing: 'easeOutCubic'
        });
    });
}

function setupScrollAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                anime({
                    targets: element,
                    opacity: [0, 1],
                    translateY: [20, 0],
                    duration: 600,
                    easing: 'easeOutCubic'
                });
                
                observer.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300`;
    
    switch (type) {
        case 'success':
            notification.classList.add('bg-green-500', 'text-white');
            break;
        case 'error':
            notification.classList.add('bg-red-500', 'text-white');
            break;
        case 'warning':
            notification.classList.add('bg-amber-500', 'text-white');
            break;
        default:
            notification.classList.add('bg-teal-500', 'text-white');
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

function showLoadingState() {
    const loadingOverlay = document.createElement('div');
    loadingOverlay.id = 'loading-overlay';
    loadingOverlay.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    loadingOverlay.innerHTML = `
        <div class="bg-white rounded-lg p-6 flex items-center space-x-4">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
            <span class="text-gray-700">Loading...</span>
        </div>
    `;
    document.body.appendChild(loadingOverlay);
}

function hideLoadingState() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.remove();
    }
}

function showUploadProgress() {
    const uploadZone = document.querySelector('.upload-zone');
    if (uploadZone) {
        uploadZone.innerHTML = `
            <div class="text-center">
                <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-teal-500 mx-auto mb-4"></div>
                <p class="text-gray-600">Analyzing your resume...</p>
            </div>
        `;
    }
}

function hideUploadProgress() {
    const uploadZone = document.querySelector('.upload-zone');
    if (uploadZone) {
        uploadZone.innerHTML = `
            <div class="mb-6">
                <svg class="mx-auto h-16 w-16 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                </svg>
            </div>
            <h3 class="text-2xl font-semibold text-gray-800 mb-2">Upload Your Resume</h3>
            <p class="text-gray-600 mb-4">Drag and drop your PDF resume or click to browse</p>
            <button class="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Choose File
            </button>
        `;
    }
}

// Event listeners
function setupEventListeners() {
    // Handle window resize for responsive charts
    window.addEventListener('resize', () => {
        if (typeof echarts !== 'undefined') {
            echarts.getInstanceByDom(document.getElementById('progress-chart'))?.resize();
            echarts.getInstanceByDom(document.getElementById('skills-radar-chart'))?.resize();
            echarts.getInstanceByDom(document.getElementById('salary-trends-chart'))?.resize();
        }
    });
    
    // Handle mobile menu toggle
    const mobileMenuButton = document.querySelector('[data-mobile-menu]');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', toggleMobileMenu);
    }
}

function toggleMobileMenu() {
    const mobileMenu = document.querySelector('[data-mobile-menu-content]');
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
    }
}

// Career guidance specific functions
function updateCareerAssessment() {
    // Simulate career assessment update
    const assessmentData = {
        analyticalThinking: 85,
        creativeProblemSolving: 78,
        teamCollaboration: 92,
        leadershipPotential: 67
    };
    
    // Update progress bars
    Object.keys(assessmentData).forEach((skill, index) => {
        setTimeout(() => {
            const progressBar = document.querySelector(`[data-skill="${skill}"]`);
            if (progressBar) {
                anime({
                    targets: progressBar,
                    width: `${assessmentData[skill]}%`,
                    duration: 1000,
                    easing: 'easeOutCubic'
                });
            }
        }, index * 200);
    });
}

// Export functions for global access
window.CareerAI = {
    handleResumeUpload,
    removeResume,
    searchJobs,
    applyToJob,
    saveJob,
    viewJobDetails,
    closeModal,
    moveApplication,
    acceptOffer,
    loadMoreJobs,
    scrollToSection,
    updateCareerAssessment
};

console.log('CareerAI JavaScript loaded successfully!');