// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector(".mobile-menu-toggle")
const navMenu = document.querySelector(".nav-menu")

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active")
  })
}

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (navMenu && !e.target.closest(".navbar")) {
    navMenu.classList.remove("active")
  }
})

// Theme Toggle
const themeToggle = document.getElementById("theme-toggle")
const body = document.body

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem("theme") || "light"
if (currentTheme === "dark") {
  body.classList.add("dark-mode")
  if (themeToggle) {
    themeToggle.textContent = "☀️"
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode")

    // Save theme preference
    const theme = body.classList.contains("dark-mode") ? "dark" : "light"
    localStorage.setItem("theme", theme)

    // Update button icon
    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙"
  })
}

// Popup Modal - Shows after 5 seconds
const popupModal = document.getElementById("signin-popup")
let popupTimer = null

// Show popup after 5 seconds on homepage
if ((popupModal && window.location.pathname.includes("index.html")) || window.location.pathname === "/") {
  popupTimer = setTimeout(() => {
    popupModal.classList.add("active")
  }, 35000)
}

// Close popup
const popupClose = document.getElementById("popup-close")
if (popupClose) {
  popupClose.addEventListener("click", (e) => {
    e.stopPropagation()
    popupModal.classList.remove("active")
  })
}

// Redirect to signin when clicking on the modal background
if (popupModal) {
  popupModal.addEventListener("click", (e) => {
    if (e.target === popupModal) {
      window.location.href = "signin.html"
    }
  })

  // Prevent clicks inside the popup content from triggering redirect
  const popupContent = document.querySelector(".popup-content")
  if (popupContent) {
    popupContent.addEventListener("click", (e) => {
      e.stopPropagation()
    })
  }
}

// Redirect wellness focus cards to signin
const learnMoreLinks = document.querySelectorAll(".flip-card-back .learn-more")
learnMoreLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    window.location.href = "signin.html"
  })
})

// Animated Counter for Stats
function animateCounter(element, target, duration = 2000) {
  const start = 0
  const increment = target / (duration / 16) // 60fps
  let current = start

  const timer = setInterval(() => {
    current += increment
    if (current >= target) {
      element.textContent = target.toLocaleString()
      clearInterval(timer)
    } else {
      element.textContent = Math.floor(current).toLocaleString()
    }
  }, 16)
}

// Intersection Observer for Stats Animation
const statNumbers = document.querySelectorAll(".stat-number")
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = Number.parseInt(entry.target.getAttribute("data-target"))
        animateCounter(entry.target, target)
        statsObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

statNumbers.forEach((stat) => {
  statsObserver.observe(stat)
})

// Meal Planner Interactive Selection
const optionCards = document.querySelectorAll(".option-card")
const selectedOptions = document.getElementById("selected-options")
const submitPlanBtn = document.getElementById("submit-plan")
let selectedMealOptions = []

optionCards.forEach((card) => {
  card.addEventListener("click", () => {
    const option = card.getAttribute("data-option")

    // Toggle selection
    if (card.classList.contains("selected")) {
      card.classList.remove("selected")
      selectedMealOptions = selectedMealOptions.filter((item) => item !== option)
    } else {
      card.classList.add("selected")
      selectedMealOptions.push(option)
    }

    // Update selected display
    updateSelectedDisplay()
  })
})

function updateSelectedDisplay() {
  if (selectedOptions) {
    if (selectedMealOptions.length === 0) {
      selectedOptions.innerHTML = '<p style="color: var(--color-text-secondary);">Select your preferences above</p>'
    } else {
      selectedOptions.innerHTML = selectedMealOptions
        .map((option) => `<span class="selected-item">${formatOptionName(option)}</span>`)
        .join("")
    }
  }
}

function formatOptionName(option) {
  return option
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

if (submitPlanBtn) {
  submitPlanBtn.addEventListener("click", () => {
    if (selectedMealOptions.length === 0) {
      alert("Please select at least one meal preference!")
      return
    }

    // Redirect to signin page
    window.location.href = "signin.html"
  })
}

// Chat Widget
const chatToggle = document.getElementById("chat-toggle")
const chatClose = document.getElementById("chat-close")
const chatBox = document.getElementById("chat-box")
const chatInput = document.querySelector(".chat-input input")
const chatSendBtn = document.querySelector(".chat-input button")
const chatMessages = document.querySelector(".chat-messages")

if (chatToggle) {
  chatToggle.addEventListener("click", () => {
    chatBox.classList.toggle("active")
  })
}

if (chatClose) {
  chatClose.addEventListener("click", () => {
    chatBox.classList.remove("active")
  })
}

function addChatMessage(message, isBot = false) {
  const messageDiv = document.createElement("div")
  messageDiv.classList.add("chat-message")
  messageDiv.classList.add(isBot ? "bot" : "user")
  messageDiv.innerHTML = `<p>${message}</p>`
  chatMessages.appendChild(messageDiv)
  chatMessages.scrollTop = chatMessages.scrollHeight
}

if (chatSendBtn) {
  chatSendBtn.addEventListener("click", sendChatMessage)
}

if (chatInput) {
  chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      sendChatMessage()
    }
  })
}

function sendChatMessage() {
  const message = chatInput.value.trim()
  if (message === "") return

  addChatMessage(message, false)
  chatInput.value = ""

  // Simulate bot response
  setTimeout(() => {
    const responses = [
      "Thank you for your message! A team member will respond shortly.",
      "I understand. Let me help you with that.",
      "Great question! Our meal plans are customized based on your needs.",
      "I'd be happy to assist you with more information about our services.",
    ]
    const randomResponse = responses[Math.floor(Math.random() * responses.length)]
    addChatMessage(randomResponse, true)
  }, 1000)
}

// Sign In / Register Toggle
const showRegisterBtn = document.getElementById("show-register")
const showSigninBtn = document.getElementById("show-signin")
const signinBox = document.querySelector(".auth-box:first-child")
const registerBox = document.getElementById("register-box")

if (showRegisterBtn) {
  showRegisterBtn.addEventListener("click", (e) => {
    e.preventDefault()
    signinBox.style.display = "none"
    registerBox.style.display = "block"
    registerBox.style.animation = "fade-in 0.5s ease"
  })
}

if (showSigninBtn) {
  showSigninBtn.addEventListener("click", (e) => {
    e.preventDefault()
    registerBox.style.display = "none"
    signinBox.style.display = "block"
    signinBox.style.animation = "fade-in 0.5s ease"
  })
}

// Form Submissions
const signinForm = document.getElementById("signin-form")
const registerForm = document.getElementById("register-form")
const contactForm = document.getElementById("contact-form")

if (signinForm) {
  signinForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const email = document.getElementById("email").value
    alert(`Welcome back! Signing in as ${email}...`)
    // In a real app, this would authenticate the user
  })
}

if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const name = document.getElementById("reg-name").value
    const password = document.getElementById("reg-password").value
    const confirm = document.getElementById("reg-confirm").value

    if (password !== confirm) {
      alert("Passwords do not match!")
      return
    }

    alert(`Welcome to VitalSilver Wellness, ${name}! Your account has been created.`)
    // In a real app, this would create the user account
  })
}

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const name = document.getElementById("name").value
    alert(`Thank you, ${name}! We've received your message and will respond within 24 hours.`)
    contactForm.reset()
  })
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault()
      document.querySelector(href).scrollIntoView({
        behavior: "smooth",
      })
    }
  })
})

// Intersection Observer for Fade In Animations
const fadeElements = document.querySelectorAll(".fade-in, .fade-in-up, .slide-in-right")
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        fadeObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.1 },
)

fadeElements.forEach((element) => {
  element.style.opacity = "0"
  fadeObserver.observe(element)
})

// Add loading animation for images
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll("img")
  images.forEach((img) => {
    img.addEventListener("load", () => {
      img.style.animation = "fade-in 0.5s ease"
    })
  })
})

console.log("VitalSilver Wellness - Loaded successfully! 🌿")
