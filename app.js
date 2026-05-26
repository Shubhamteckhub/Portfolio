/* ==========================================================================
   FUTURE CYBERPUNK INTERACTION ENGINE & WebGL ENVIRONMENT
   Developer: Shubham Modak (Java Full Stack & AI/ML Specialist)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Active Components Tracker
  initLoader();
  initMobileMenu();
  initNavbarScroll();
  initTypingRole();
  initMouseGlow();
  initTiltCards();
  initProjectLogs();
  initSkillsFilter();
  initScrollReveal();
  initThreeJS();
  initSystemClock();
});

/* ==========================================================================
   1. LOW-LEVEL TERMINAL BOOT LOADER
   ========================================================================== */
function initLoader() {
  const loader = document.getElementById('loader');
  const loaderLog = document.getElementById('loader-log');
  const progressBar = document.getElementById('loader-progress');
  const percentText = document.getElementById('loader-percent');
  const mainContent = document.getElementById('main-content');

  const logs = [
    { percent: 0, text: '>> INITIATING QUANTUM PROTOCOL...' },
    { percent: 8, text: '>> CONNECTING NEURAL INTEGRITY SYSTEM... SYNAPSE ACTIVE' },
    { percent: 18, text: '>> SCANNING HARDWARE BUFFER... INTEL CORE v14 // 64 CORES DETECTED' },
    { percent: 28, text: '>> MOUNTING JAVA RUNTIME ENVIRONMENT... SECURE JVM BIND OK', status: 'success' },
    { percent: 38, text: '>> DRIVING SPRING BOOT SERVER CORE... SPRING.DATA.JPA SYNCED', status: 'success' },
    { percent: 48, text: '>> BINDING RELATIONAL DATABASES... MySQL POOL CONFIG [STABLE]', status: 'success' },
    { percent: 58, text: '>> INJECTING REACT.JS VIEW PORTALS... VIRTUAL DOM CONNECTED', status: 'success' },
    { percent: 68, text: '>> SECURING CRYPTO TOKEN PROTOCOLS... JWT AUTH VECTORS LOADED', status: 'success' },
    { percent: 78, text: '>> ACQUIRING NEURAL AI/ML CORE SYSTEMS... CLAUDE_ANTIGRAVITY SYNCED', status: 'success' },
    { percent: 88, text: '>> LAUNCHING THREE.js 3D WebGL GRAPHICS ENGINE... RENDER LAYER ATTACHED', status: 'success' },
    { percent: 95, text: '>> OPTIMIZING FLOATING CODING FIELDS... STACK FLOATING', status: 'success' },
    { percent: 100, text: '>> INITIATION PROTOCOL VERIFIED. WELCOME DEVELOPER.', status: 'success' }
  ];

  let currentPercent = 0;
  let logIndex = 0;

  const interval = setInterval(() => {
    // Increment percentage
    currentPercent += Math.floor(Math.random() * 3) + 1;
    if (currentPercent >= 100) {
      currentPercent = 100;
      clearInterval(interval);
      
      // Finalize loader
      progressBar.style.setProperty('--percent', '100%');
      percentText.textContent = '100%';
      
      // Append final logs and fade out
      appendLogLine('>> BOOTING INTERFACE MATRIX... OK', 'success');
      setTimeout(() => {
        loader.classList.add('fade-out');
        document.body.classList.remove('loading-state');
        mainContent.classList.add('active');
      }, 800);
    } else {
      // Progress UI Update
      progressBar.style.width = `${currentPercent}%`;
      percentText.textContent = `${String(currentPercent).padStart(2, '0')}%`;

      // Check for logs to inject
      if (logIndex < logs.length && currentPercent >= logs[logIndex].percent) {
        appendLogLine(logs[logIndex].text, logs[logIndex].status);
        logIndex++;
      }
    }
  }, 35);

  function appendLogLine(text, status = '') {
    const p = document.createElement('p');
    p.className = 'log-line';
    if (status === 'success') p.classList.add('log-success');
    if (status === 'warn') p.classList.add('log-warn');
    p.textContent = text;
    loaderLog.appendChild(p);
    loaderLog.scrollTop = loaderLog.scrollHeight;
  }
}

/* ==========================================================================
   2. MOBILE NAV DRAWER INTERACTION
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('mobile-nav');
  const links = document.querySelectorAll('.mobile-link');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
    const icon = toggle.querySelector('i');
    if (icon) {
      if (menu.classList.contains('active')) {
        icon.setAttribute('data-lucide', 'x');
      } else {
        icon.setAttribute('data-lucide', 'menu');
      }
      lucide.createIcons();
    }
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
      const icon = toggle.querySelector('i');
      if (icon) {
        icon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
      }
    });
  });
}

/* ==========================================================================
   3. FLOATING HUD HEADER EVENT
   ========================================================================== */
function initNavbarScroll() {
  const header = document.querySelector('.hud-navbar');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   4. ROLES TERMINAL AUTO-TYPING SEQUENCE
   ========================================================================== */
function initTypingRole() {
  const textEl = document.getElementById('typing-text');
  if (!textEl) return;

  const roles = [
    'Java Full Stack Developer',
    'Future AI/ML Engineer',
    'Software Developer'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      textEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Deleting is faster
    } else {
      textEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // Natural typing speed
    }

    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at complete string
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Brief pause before typing next
    }

    setTimeout(type, typingSpeed);
  }

  // Initiate loop
  setTimeout(type, 1000);
}

/* ==========================================================================
   5. MOUSE FOLLOW SPOTLIGHT GLOW
   ========================================================================== */
function initMouseGlow() {
  const glow = document.getElementById('mouse-glow');
  if (!glow) return;

  window.addEventListener('mousemove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
}

/* ==========================================================================
   6. HOLOGRAPHIC 3D CARDS TILT INTERACT
   ========================================================================== */
function initTiltCards() {
  const cards = document.querySelectorAll('[data-tilt]');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x coordinate inside element
      const y = e.clientY - rect.top;  // y coordinate inside element
      
      const width = rect.width;
      const height = rect.height;
      
      // Calculate rotation angles based on cursor offset
      const rotateX = ((y / height) - 0.5) * -12; // cap max 6deg rotation
      const rotateY = ((x / width) - 0.5) * 12;  // cap max 6deg rotation

      // Apply transformations
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px) scale(1.015)`;
      
      // Update mouse location variables for CSS radial light tracking
      const mouseXPercent = (x / width) * 100;
      const mouseYPercent = (y / height) * 100;
      card.style.setProperty('--mouse-x', `${mouseXPercent}%`);
      card.style.setProperty('--mouse-y', `${mouseYPercent}%`);
    });

    card.addEventListener('mouseleave', () => {
      // Re-center smoothly on leave
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
      card.style.setProperty('--mouse-x', '50%');
      card.style.setProperty('--mouse-y', '50%');
    });
  });
}

/* ==========================================================================
   7. PROJECT MONITOR SERVER REAL-TIME LOG EMULATOR
   ========================================================================== */
function initProjectLogs() {
  const logContainer = document.getElementById('monitor-logs');
  if (!logContainer) return;

  const mockMessages = [
    { type: 'info', text: 'Spring Security verifying route: /api/v3/books' },
    { type: 'ok', text: 'Authentication token valid. User: AdminModak.' },
    { type: 'info', text: 'Executing SQL: SELECT * FROM lms_library.reservation WHERE id=?' },
    { type: 'ok', text: 'DB Query successful. Fetched asset code: SNU-89A' },
    { type: 'info', text: 'Sending JSON response payload... SECURE CONNECTION SYNCED' },
    { type: 'warn', text: 'Garbage collector initiated. System cache scrubbed.' },
    { type: 'info', text: 'Role validation check: ADMIN LEVEL GRANTED.' },
    { type: 'ok', text: 'Book reservation processed: Java Design Patterns' }
  ];

  let index = 0;

  setInterval(() => {
    const time = new Date();
    const timeStr = `[${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}:${String(time.getSeconds()).padStart(2, '0')}]`;
    const msg = mockMessages[index];
    
    const line = document.createElement('div');
    line.className = 'c-line';
    
    let label = 'INFO:';
    let cssClass = 'c-info';
    if (msg.type === 'ok') { label = 'OK:'; cssClass = 'c-ok'; }
    if (msg.type === 'warn') { label = 'WARN:'; cssClass = 'c-warn'; }

    line.innerHTML = `<span class="c-time">${timeStr}</span> <span class="${cssClass}">${label}</span> ${msg.text}`;
    
    logContainer.appendChild(line);
    logContainer.scrollTop = logContainer.scrollHeight;

    // Keep logs capped at maximum 7 lines to maintain UI height bounds
    if (logContainer.children.length > 7) {
      logContainer.removeChild(logContainer.firstChild);
    }

    index = (index + 1) % mockMessages.length;
  }, 3500);
}

/* ==========================================================================
   8. SKILLS MATRIX FILTER ARCHITECTURE
   ========================================================================== */
function initSkillsFilter() {
  const tabs = document.querySelectorAll('.skill-tab');
  const cards = document.querySelectorAll('.skill-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Toggle tab highlights
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      cards.forEach(card => {
        if (filter === 'all' || card.classList.contains(filter)) {
          card.classList.remove('hidden');
          // Smooth fade-in
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.8)';
          // Fully remove from grid bounds after transitions finish
          setTimeout(() => {
            card.classList.add('hidden');
          }, 300);
        }
      });
    });
  });
}

/* ==========================================================================
   9. VIEWPORT SCROLL REVEAL TRIGGERS
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.scroll-reveal');

  function checkReveal() {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top;

      if (elTop < triggerBottom) {
        el.classList.add('revealed');
      }
    });
  }

  window.addEventListener('scroll', checkReveal);
  // Proactive run in case elements already lie inside initial landing area
  setTimeout(checkReveal, 1000);
}

/* ==========================================================================
   10. THREEJS INTERACTIVE WEBGL HOLOGRAPHIC SCENE
   ========================================================================== */
function initThreeJS() {
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas) return;

  // Scene Setup
  const scene = new THREE.Scene();
  
  // Camera Setup
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 12;

  // Renderer Setup
  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // 10a. Global Ambient Code Particles Matrix
  const particleCount = 1800;
  const particleGeometry = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    // Distribute randomly across a wide space cube
    particlePositions[i] = (Math.random() - 0.5) * 40;     // X axis
    particlePositions[i + 1] = (Math.random() - 0.5) * 40; // Y axis
    particlePositions[i + 2] = (Math.random() - 0.5) * 40; // Z axis
  }

  particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

  // Point particles styled as tiny cyan highlights
  const particleMaterial = new THREE.PointsMaterial({
    size: 0.045,
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.45,
    blending: THREE.AdditiveBlending
  });

  const ambientParticles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(ambientParticles);

  // 10b. Central Glowing AI Neural Sphere
  const sphereNodeCount = 900;
  const sphereGeometry = new THREE.BufferGeometry();
  const spherePositions = new Float32Array(sphereNodeCount * 3);
  const baseRadius = 3.2;

  // Distribute points evenly on a sphere using Fibonacci distribution
  for (let i = 0; i < sphereNodeCount; i++) {
    const phi = Math.acos(-1 + (2 * i) / sphereNodeCount);
    const theta = Math.sqrt(sphereNodeCount * Math.PI) * phi;

    const idx = i * 3;
    spherePositions[idx] = baseRadius * Math.sin(phi) * Math.cos(theta);     // X
    spherePositions[idx + 1] = baseRadius * Math.sin(phi) * Math.sin(theta); // Y
    spherePositions[idx + 2] = baseRadius * Math.cos(phi);                  // Z
  }

  sphereGeometry.setAttribute('position', new THREE.BufferAttribute(spherePositions, 3));

  // Store original positions for deformation math
  const originalPositions = spherePositions.slice();

  // Create point cloud for the sphere - glowing purple
  const sphereMaterial = new THREE.PointsMaterial({
    size: 0.065,
    color: 0x7000ff,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending
  });

  const neuralSphere = new THREE.Points(sphereGeometry, sphereMaterial);
  scene.add(neuralSphere);

  // Set initial coordinates for interaction
  let targetX = 0;
  let targetY = 0;
  let scrollY = 0;

  // Track viewport relative mouse locations
  window.addEventListener('mousemove', (e) => {
    targetX = ((e.clientX / window.innerWidth) - 0.5) * 1.5;
    targetY = -((e.clientY / window.innerHeight) - 0.5) * 1.5;
  });

  // Track scroll depth
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  });

  // Resize window handler
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });

  // Render Engine Loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Rotate Ambient background grid slowly
    ambientParticles.rotation.y = elapsedTime * 0.015;
    ambientParticles.rotation.x = elapsedTime * 0.005;

    // Background drifting vertical speed
    const positions = particleGeometry.attributes.position.array;
    for (let i = 1; i < positions.length; i += 3) {
      positions[i] -= 0.006; // move down
      if (positions[i] < -20) {
        positions[i] = 20; // wrap back up
      }
    }
    particleGeometry.attributes.position.needsUpdate = true;

    // Organic neural sphere warping
    const spherePos = sphereGeometry.attributes.position.array;
    for (let i = 0; i < sphereNodeCount; i++) {
      const idx = i * 3;
      
      const x = originalPositions[idx];
      const y = originalPositions[idx + 1];
      const z = originalPositions[idx + 2];

      // Mathematical sine-wave distortion mimicking synaptic noise pulsing
      const distortion = 1 + 0.12 * Math.sin(x * 0.8 + elapsedTime * 1.8) * Math.cos(y * 0.8 + elapsedTime * 1.5) * Math.sin(z * 0.8 + elapsedTime * 1.2);
      
      spherePos[idx] = x * distortion;
      spherePos[idx + 1] = y * distortion;
      spherePos[idx + 2] = z * distortion;
    }
    sphereGeometry.attributes.position.needsUpdate = true;

    // Apply interactive rotations on the Neural Sphere
    neuralSphere.rotation.y = elapsedTime * 0.08;
    neuralSphere.rotation.x = elapsedTime * 0.04;

    // Mouse-follow attraction logic (smooth spring interpolation)
    neuralSphere.position.x += (targetX - neuralSphere.position.x) * 0.05;
    neuralSphere.position.y += (targetY - neuralSphere.position.y) * 0.05;

    // Scroll parallax depth effect
    neuralSphere.position.z = -scrollY * 0.008; 
    ambientParticles.position.y = scrollY * 0.01;

    // Responsive position check: shift sphere to the right on desktop, center on mobile
    if (window.innerWidth > 992) {
      neuralSphere.position.x += (4 - neuralSphere.position.x) * 0.05; // rest on the right side
    } else {
      neuralSphere.position.x += (0 - neuralSphere.position.x) * 0.05; // center on mobile
    }

    renderer.render(scene, camera);
  }

  // Fire WebGL render sequence
  animate();
}

/* ==========================================================================
   11. REAL-TIME SYSTEM CLOCK
   ========================================================================== */
function initSystemClock() {
  const clockEl = document.getElementById('system-time');
  if (!clockEl) return;

  function updateTime() {
    const time = new Date();
    // Emits structured ISO stamp matching Shubham's system timestamp format
    const year = time.getUTCFullYear();
    const month = String(time.getUTCMonth() + 1).padStart(2, '0');
    const day = String(time.getUTCDate()).padStart(2, '0');
    const hours = String(time.getUTCHours()).padStart(2, '0');
    const minutes = String(time.getUTCMinutes()).padStart(2, '0');
    const seconds = String(time.getUTCSeconds()).padStart(2, '0');
    
    clockEl.textContent = `UTC: ${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  }

  setInterval(updateTime, 1000);
  updateTime(); // prime clock immediately
}
