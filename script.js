// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function () {

    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function () {
            navMenu.classList.toggle('active');
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });

                if (navMenu) {
                    navMenu.classList.remove('active');
                }
            }
        });
    });

    // Form Submission with AJAX
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = new FormData(this);
            const formMessage = document.getElementById('formMessage');
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            if (!name || !email || !subject || !message) {
                formMessage.textContent = 'Please fill in all fields.';
                formMessage.className = 'error';
                return;
            }

            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            formMessage.textContent = '';
            formMessage.className = '';

            fetch(this.action, {
                method: 'POST',
                body: formData
            })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        formMessage.textContent = data.message;
                        formMessage.className = 'success';
                        contactForm.reset();
                    } else {
                        formMessage.textContent = data.errors.join(' ');
                        formMessage.className = 'error';
                    }
                })
                .catch(error => {
                    formMessage.textContent = 'An error occurred. Please try again.';
                    formMessage.className = 'error';
                    console.error('Error:', error);
                })
                .finally(() => {
                    submitBtn.textContent = originalBtnText;
                    submitBtn.disabled = false;

                    setTimeout(() => {
                        formMessage.textContent = '';
                        formMessage.className = '';
                    }, 5000);
                });
        });
    }

    // Sticky Header
    window.addEventListener('scroll', function () {
        const header = document.querySelector('header');
        if (!header) return;

        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(44, 62, 80, 0.95)';
        } else {
            header.style.backgroundColor = 'var(--secondary-color)';
        }
    });

    // Animate Skill Bars
    const animateSkillBars = () => {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
        });
    };

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const observer = new IntersectionObserver((entries, observerInstance) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillBars();
                    observerInstance.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(skillsSection);
    }

    // Portfolio Item Animation
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    const portfolioObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    portfolioItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        portfolioObserver.observe(item);
    });

    // Fetch and Render Submissions
    const submissionsContainer = document.getElementById('submissionsContainer');
    if (submissionsContainer) {

        async function fetchAndRenderSubmissions() {
            try {
                const resp = await fetch('get_submissions.php');
                const data = await resp.json();

                if (!data || data.length === 0) {
                    submissionsContainer.textContent = 'No submissions found.';
                    return;
                }

                const table = document.createElement('table');
                table.className = 'submissions-table';

                const thead = document.createElement('thead');
                thead.innerHTML = '<tr><th>Name</th><th>Email</th><th>Subject</th><th>Message</th></tr>';
                table.appendChild(thead);

                const tbody = document.createElement('tbody');

                data.forEach(item => {
                    const tr = document.createElement('tr');

                    const tdName = document.createElement('td');
                    tdName.textContent = item.name || '';

                    const tdEmail = document.createElement('td');
                    tdEmail.textContent = item.email || '';

                    const tdSubject = document.createElement('td');
                    tdSubject.textContent = item.subject || '';

                    const tdMessage = document.createElement('td');
                    tdMessage.textContent = item.message || '';

                    tr.append(tdName, tdEmail, tdSubject, tdMessage);
                    tbody.appendChild(tr);
                });

                table.appendChild(tbody);
                submissionsContainer.innerHTML = '';
                submissionsContainer.appendChild(table);

            } catch (err) {
                submissionsContainer.textContent = 'Failed to load submissions.';
                console.error(err);
            }
        }

        fetchAndRenderSubmissions();
    }

});
