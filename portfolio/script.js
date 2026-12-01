/* ============================================================
   Rohail Afridi — Developer Portfolio
   Vanilla JavaScript. No frameworks.
   ============================================================ */

(function () {
    'use strict';

    // =========================================================
    // Theme Management
    // =========================================================
    const THEME_STORAGE_KEY = 'portfolio-theme';
    const THEME_DARK = 'dark';
    const THEME_LIGHT = 'light';
    const themeToggle = document.getElementById('themeToggle');

    function getInitialTheme() {
        let preferred = THEME_DARK;
        try {
            const saved = localStorage.getItem(THEME_STORAGE_KEY);
            if (saved === THEME_DARK || saved === THEME_LIGHT) {
                preferred = saved;
            } else {
                const media = window.matchMedia('(prefers-color-scheme: light)');
                preferred = media.matches ? THEME_LIGHT : THEME_DARK;
            }
        } catch (e) {
            // localStorage unavailable — use default.
        }
        return preferred;
    }

    const initialTheme = getInitialTheme();
    let currentTheme = initialTheme;

    function applyTheme(theme) {
        currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch (e) {
            // Storage unavailable — theme simply won't persist.
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const nextTheme = currentTheme === THEME_DARK ? THEME_LIGHT : THEME_DARK;
            applyTheme(nextTheme);
        });
    }

    // =========================================================
    // Mobile Navigation Menu
    // =========================================================
    const hamburger = document.querySelector('.hamburger');
    const navLinksList = document.querySelector('.nav-links');

    function toggleMobileMenu(open) {
        const willOpen = typeof open === 'boolean' ? open : !document.body.classList.contains('nav-open');
        document.body.classList.toggle('nav-open', willOpen);
        hamburger.setAttribute('aria-expanded', String(willOpen));
        hamburger.classList.toggle('active', willOpen);

        if (navLinksList) {
            navLinksList.classList.toggle('open', willOpen);
        }
    }

    if (hamburger) {
        hamburger.addEventListener('click', function () {
            toggleMobileMenu();
        });

        // Close menu after selecting a link (mobile UX).
        if (navLinksList) {
            navLinksList.addEventListener('click', function (e) {
                const link = e.target.closest('a[href^="#"]');
                if (link) {
                    toggleMobileMenu(false);
                }
            });
        }
    }

    // =========================================================
    // Scroll-to-Top Button
    // =========================================================
    const scrollTopBtn = document.getElementById('scrollTop');

    function updateScrollTopVisibility() {
        const shouldShow = window.scrollY > 350;
        scrollTopBtn.classList.toggle('visible', shouldShow);
        scrollTopBtn.setAttribute('aria-hidden', shouldShow ? 'false' : 'true');
        scrollTopBtn.tabIndex = shouldShow ? 0 : -1;
    }

    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', updateScrollTopVisibility, { passive: true });
    updateScrollTopVisibility();

    // =========================================================
    // Scroll Spy (Active Nav Link)
    // =========================================================
    const navSections = ['home', 'about', 'skills', 'projects', 'education', 'journey', 'contact']
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    const navLinkMap = new Map();
    document.querySelectorAll('.nav-link').forEach((link) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            navLinkMap.set(href.slice(1), link);
        }
    });

    let scrollSpyActiveId = null;

    function setActiveNavLink(id) {
        const link = navLinkMap.get(id);
        if (!link) return;

        document.querySelectorAll('.nav-link').forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
        link.setAttribute('aria-current', 'true');
        scrollSpyActiveId = id;
    }

    const scrollSpyObserver = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) {
                    setActiveNavLink(entry.target.id);
                }
            }
        },
        {
            rootMargin: '-30% 0px -60% 0px',
            threshold: 0,
        }
    );

    navSections.forEach((section) => scrollSpyObserver.observe(section));

    // =========================================================
    // Project Details Modal
    // =========================================================
    const PROJECTS = {
        1: {
            number: 'PROJECT · 01',
            title: 'AgentForge',
            status: 'In Development',
            statusClass: 'status-development',
            code: [
                '// agentforge — prompt pipeline sketch',
                'const context = buildPrompt(task);',
                'const reply = await model.generate(context);',
                'return parseResponse(reply);',
            ].join('\n'),
            problemStatement: 'A technology project focused on intelligent AI-powered functionality and practical applications of modern AI systems.',
            learning: [
                'How to design effective prompt pipelines',
                'How to integrate model APIs into real applications',
                'How to evaluate and parse AI-generated responses',
            ],
            tags: ['Python', 'APIs', 'Generative AI'],
        },
        2: {
            number: 'PROJECT · 02',
            title: 'AI-Powered Resume Analyzer',
            status: 'In Development',
            statusClass: 'status-development',
            code: [
                '# resume-analyzer — match scoring',
                'skills = extract_keywords(resume_text)',
                'score = compare(skills, job_requirements)',
                'return {"score": score, "gaps": missing}',
            ].join('\n'),
            problemStatement: 'An application designed to analyze resumes, evaluate their compatibility with job requirements, and provide actionable improvement suggestions.',
            learning: [
                'Keyword extraction from unstructured text',
                'Scoring methodology and gap analysis',
                'Building AI-powered web applications with Flask and Python',
            ],
            tags: ['Python', 'Flask', 'JavaScript', 'NLP Concepts'],
        },
        3: {
            number: 'PROJECT · 03',
            title: 'E-Commerce Web Application',
            status: 'Learning Project',
            statusClass: 'status-learning',
            code: [
                '<!-- storefront — product grid -->',
                '<section class="products">',
                '  {products.map(renderCard)}',
                '</section>',
            ].join('\n'),
            problemStatement: 'A responsive e-commerce web application showcasing product browsing, organized categories, and essential online shopping functionality.',
            learning: [
                'Building a full front-end experience with HTML, CSS and JavaScript',
                'Component thinking and templating logic',
                'Responsive design for real product layouts',
            ],
            tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
        },
        4: {
            number: 'PROJECT · 04',
            title: 'Additional Projects',
            status: 'Future Project',
            statusClass: 'status-future',
            code: [
                '// next-project — slot reserved',
                'const nextProject = {',
                '  title: "To be announced",',
                '  status: "planning" };',
            ].join('\n'),
            problemStatement: 'A reserved space for the next project — most likely a data-focused or backend project as my coursework progresses into databases and more advanced topics.',
            learning: [
                'Choosing a meaningful project topic',
                'Transitioning into database-backed work',
                'Planning before building',
            ],
            tags: ['To be decided'],
        },
    };

    const modal = document.getElementById('projectModal');
    const modalOverlay = modal ? modal.querySelector('.modal-overlay') : null;
    const modalClose = document.getElementById('modalClose');
    const modalNumber = document.getElementById('modalNumber');
    const modalTitle = document.getElementById('modal-title');
    const modalStatus = modal ? modal.querySelector('.modal-status') : null;
    const modalCode = document.getElementById('modalCode');
    const modalProblem = document.getElementById('modalProblem');
    const modalLearning = document.getElementById('modalLearning');
    const modalTags = document.getElementById('modalTags');
    const formSuccess = document.getElementById('formSuccess');

    let lastFocusedTrigger = null;
    let modalEscHandler = null;

    function openModal(projectId) {
        const project = PROJECTS[projectId];
        if (!project || !modal) return;

        lastFocusedTrigger = document.querySelector(
            `.project-card[data-project="${projectId}"] .project-details`
        );

        modalNumber.textContent = project.number;
        modalTitle.textContent = project.title;
        modalStatus.textContent = project.status;
        modalStatus.className = `modal-status ${project.statusClass}`;

        modalCode.innerHTML =
            '<pre><code>' +
            project.code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') +
            '</code></pre>';

        modalProblem.textContent = project.problemStatement;
        modalLearning.innerHTML = '';
        project.learning.forEach((item) => {
            const li = document.createElement('li');
            li.textContent = item;
            modalLearning.appendChild(li);
        });
        modalTags.innerHTML = '';
        project.tags.forEach((tag) => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.textContent = tag;
            modalTags.appendChild(span);
        });

        modal.hidden = false;
        requestAnimationFrame(() => modal.classList.add('open'));
        document.body.classList.add('no-scroll');
        modalClose.focus();

        // Close on Esc
        modalEscHandler = function (e) {
            if (e.key === 'Escape') {
                closeModal();
            }
        };
        document.addEventListener('keydown', modalEscHandler);
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('open');
        setTimeout(() => {
            modal.hidden = true;
        }, 220);
        document.body.classList.remove('no-scroll');

        if (modalEscHandler) {
            document.removeEventListener('keydown', modalEscHandler);
            modalEscHandler = null;
        }

        if (lastFocusedTrigger) {
            lastFocusedTrigger.focus();
            lastFocusedTrigger = null;
        }
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', function (e) {
            if (e.target === modalOverlay) closeModal();
        });
    }

    // Event delegation for project detail buttons
    document.addEventListener('click', function (e) {
        const btn = e.target.closest('.project-details');
        if (!btn) return;
        const card = btn.closest('.project-card');
        if (!card) return;
        openModal(card.getAttribute('data-project'));
    });

    // =========================================================
    // Contact Form
    // =========================================================
    const contactForm = document.getElementById('contactForm');
    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setFieldValidity(field, isValid) {
        field.classList.toggle('invalid', !isValid);
    }

    function resetFormErrors() {
        contactForm.querySelectorAll('.invalid').forEach((field) => {
            field.classList.remove('invalid');
        });
        formSuccess.hidden = true;
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            let isValid = true;
            const checks = [
                { el: contactForm.querySelector('#name'), ok: (el) => el.value.trim().length >= 2 },
                { el: contactForm.querySelector('#email'), ok: (el) => EMAIL_PATTERN.test(el.value.trim()) },
                { el: contactForm.querySelector('#subject'), ok: (el) => el.value.trim().length >= 2 },
                { el: contactForm.querySelector('#message'), ok: (el) => el.value.trim().length >= 10 },
            ];

            checks.forEach((f) => {
                const valid = f.ok(f.el);
                if (!valid) isValid = false;
                setFieldValidity(f.el, valid);
            });

            if (!isValid) {
                formSuccess.hidden = true;
                const firstInvalid = contactForm.querySelector('.invalid');
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            formSuccess.hidden = false;
            contactForm.reset();

            setTimeout(() => {
                formSuccess.hidden = true;
            }, 7000);
        });
    }

    // =========================================================
    // Init
    // =========================================================
    const homeSection = document.getElementById('home');
    if (homeSection) setActiveNavLink('home');

    updateScrollTopVisibility();

    // Handle hash changes for navigation.
    window.addEventListener('hashchange', function () {
        const hash = window.location.hash;
        if (!hash || !document.getElementById(hash.slice(1))) return;
        const section = document.getElementById(hash.slice(1));
        section.scrollIntoView({ behavior: 'smooth' });
        setActiveNavLink(section.id);
    });
})();