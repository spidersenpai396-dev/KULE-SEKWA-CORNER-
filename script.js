// ============================================
// KULE SEKUWA CORNER - Main JavaScript
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initNavbar()
    initMobileMenu()
    initSmoothScroll()
    initReservationForm()
    initScrollAnimations()
})

// ============================================
// NAVBAR FUNCTIONALITY
// ============================================
function initNavbar() {
    const navbar = document.getElementById('navbar')
    if (!navbar) return

    // Handle scroll effect
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled')
        } else {
            navbar.classList.remove('scrolled')
        }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Initial check
}

// ============================================
// MOBILE MENU
// ============================================
function initMobileMenu() {
    const navToggle = document.getElementById('navToggle')
    const mobileMenu = document.getElementById('mobileMenu')
    
    if (!navToggle || !mobileMenu) return

    // Toggle mobile menu
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active')
        mobileMenu.classList.toggle('active')
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : ''
    })

    // Close mobile menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a')
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active')
            mobileMenu.classList.remove('active')
            document.body.style.overflow = ''
        })
    })

    // Mobile dropdown toggle
    const dropdownToggle = document.querySelector('.mobile-dropdown-toggle')
    const dropdownMenu = document.querySelector('.mobile-dropdown-menu')
    
    if (dropdownToggle && dropdownMenu) {
        dropdownToggle.addEventListener('click', () => {
            dropdownMenu.classList.toggle('active')
        })
    }
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]')
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href')
            if (href === '#') return
            
            const target = document.querySelector(href)
            if (target) {
                e.preventDefault()
                
                const navbar = document.getElementById('navbar')
                const navbarHeight = navbar ? navbar.offsetHeight : 80
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                })
            }
        })
    })
}

// ============================================
// RESERVATION FORM
// ============================================
function initReservationForm() {
    const form = document.getElementById('reservationForm')
    const confirmation = document.getElementById('confirmation')
    const referenceCode = document.getElementById('referenceCode')
    
    if (!form || !confirmation || !referenceCode) return
    
    // Set minimum date to tomorrow
    const dateInput = document.getElementById('date')
    if (dateInput) {
        const tomorrow = new Date()
        tomorrow.setDate(tomorrow.getDate() + 1)
        const year = tomorrow.getFullYear()
        const month = String(tomorrow.getMonth() + 1).padStart(2, '0')
        const day = String(tomorrow.getDate()).padStart(2, '0')
        dateInput.min = `${year}-${month}-${day}`
        dateInput.value = `${year}-${month}-${day}`
    }
    
    // Handle form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault()
        
        // Generate reference code
        const timestamp = Date.now().toString(36).toUpperCase()
        const random = Math.random().toString(36).substring(2, 5).toUpperCase()
        const code = `KSC-${timestamp}${random}`
        referenceCode.textContent = code
        
        // Show confirmation
        form.style.display = 'none'
        confirmation.classList.remove('hidden')
        
        // Scroll to confirmation
        confirmation.scrollIntoView({ behavior: 'smooth', block: 'center' })
        
        // Reset form
        form.reset()
        // Reset date to tomorrow
        if (dateInput) {
            const tomorrow = new Date()
            tomorrow.setDate(tomorrow.getDate() + 1)
            const year = tomorrow.getFullYear()
            const month = String(tomorrow.getMonth() + 1).padStart(2, '0')
            const day = String(tomorrow.getDate()).padStart(2, '0')
            dateInput.value = `${year}-${month}-${day}`
        }
    })
}

// Reset form function (called from HTML)
function resetForm() {
    const form = document.getElementById('reservationForm')
    const confirmation = document.getElementById('confirmation')
    
    if (form && confirmation) {
        form.style.display = 'block'
        confirmation.classList.add('hidden')
        
        // Scroll back to form
        form.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
}

// Make resetForm globally accessible
window.resetForm = resetForm

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    // Add animation classes to elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-slide-up')
                observer.unobserve(entry.target)
            }
        })
    }, observerOptions)
    
    // Observe sections and cards
    const animatedElements = document.querySelectorAll(
        '.feature-card, .menu-card, .room-card, .menu-item, .contact-item, .gallery-item'
    )
    
    animatedElements.forEach(el => {
        el.style.opacity = '0'
        el.style.transform = 'translateY(20px)'
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out'
        observer.observe(el)
    })
    
    // Add CSS for animated elements
    const style = document.createElement('style')
    style.textContent = `
        .animate-slide-up {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `
    document.head.appendChild(style)
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout)
            func(...args)
        }
        clearTimeout(timeout)
        timeout = setTimeout(later, wait)
    }
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args)
            inThrottle = true
            setTimeout(() => inThrottle = false, limit)
        }
    }
}

// ============================================
// ACTIVE NAV LINK HIGHLIGHT
// ============================================
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]')
    const navLinks = document.querySelectorAll('.nav-link')
    
    function highlightNavLink() {
        const scrollPosition = window.scrollY + 100
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop
            const sectionHeight = section.offsetHeight
            const sectionId = section.getAttribute('id')
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active')
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active')
                    }
                })
            }
        })
    }
    
    window.addEventListener('scroll', throttle(highlightNavLink, 100))
    highlightNavLink()
}

// Initialize active nav link
initActiveNavLink()

// ============================================
// FORM VALIDATION
// ============================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
}

function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]+$/
    return re.test(phone) && phone.length >= 10
}

// Add validation to form inputs
const emailInput = document.getElementById('email')
const phoneInput = document.getElementById('phone')

if (emailInput) {
    emailInput.addEventListener('blur', () => {
        if (emailInput.value && !validateEmail(emailInput.value)) {
            emailInput.style.borderColor = '#dc2626'
            emailInput.style.boxShadow = '0 0 0 3px rgba(220, 38, 38, 0.1)'
        } else {
            emailInput.style.borderColor = ''
            emailInput.style.boxShadow = ''
        }
    })
}

if (phoneInput) {
    phoneInput.addEventListener('blur', () => {
        if (phoneInput.value && !validatePhone(phoneInput.value)) {
            phoneInput.style.borderColor = '#dc2626'
            phoneInput.style.boxShadow = '0 0 0 3px rgba(220, 38, 38, 0.1)'
        } else {
            phoneInput.style.borderColor = ''
            phoneInput.style.boxShadow = ''
        }
    })
}

// ============================================
// PERFORMANCE OPTIMIZATIONS
// ============================================

// Lazy load images
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]')
    images.forEach(img => {
        img.src = img.dataset.src || img.src
    })
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script')
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js'
    document.body.appendChild(script)
}

// ============================================
// CONSOLE EASTER EGG
// ============================================
console.log('%c🔥 Kule Sekuwa Corner %c- Authentic Open-Fire Dining',
    'font-size: 20px; font-weight: bold; color: #D95326;',
    'font-size: 14px; color: #121212;'
)
console.log('%cReady to experience the warmth of open-fire cooking?',
    'font-style: italic; color: #C5A059;'
)