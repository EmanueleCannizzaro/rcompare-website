// RCompare Website JavaScript

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
            }
        });
    }

    // FAQ Accordion with ARIA support
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach((item, index) => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (question && answer) {
            // Set up ARIA attributes
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            question.setAttribute('id', questionId);
            question.setAttribute('aria-expanded', 'false');
            question.setAttribute('aria-controls', answerId);

            answer.setAttribute('id', answerId);
            answer.setAttribute('role', 'region');
            answer.setAttribute('aria-labelledby', questionId);
            answer.setAttribute('aria-hidden', 'true');

            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close other items and update their ARIA
                faqItems.forEach((other, otherIndex) => {
                    if (other !== item) {
                        other.classList.remove('active');
                        const otherQuestion = other.querySelector('.faq-question');
                        const otherAnswer = other.querySelector('.faq-answer');
                        if (otherQuestion) otherQuestion.setAttribute('aria-expanded', 'false');
                        if (otherAnswer) otherAnswer.setAttribute('aria-hidden', 'true');
                    }
                });

                // Toggle current item
                item.classList.toggle('active');
                question.setAttribute('aria-expanded', !isActive);
                answer.setAttribute('aria-hidden', isActive);
            });
        }
    });

    // Installation Tabs with hash support
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    function activateTab(tabId) {
        tabButtons.forEach(b => b.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        const targetBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
        const targetContent = document.getElementById(tabId);

        if (targetBtn && targetContent) {
            targetBtn.classList.add('active');
            targetContent.classList.add('active');
            return true;
        }
        return false;
    }

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;
            activateTab(target);
            // Update URL hash without scrolling
            history.replaceState(null, '', `#${target}`);
        });
    });

    // Handle deep links (e.g., /install#source)
    if (tabButtons.length > 0) {
        const hash = window.location.hash.slice(1);
        if (hash && activateTab(hash)) {
            // Scroll to the tab content after a brief delay
            setTimeout(() => {
                const targetContent = document.getElementById(hash);
                if (targetContent) {
                    targetContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }, 100);
        }
    }

    // Copy code to clipboard with fallback
    document.querySelectorAll('.code-block').forEach(block => {
        block.style.position = 'relative';
        block.style.cursor = 'pointer';
        block.title = 'Click to copy';

        block.addEventListener('click', async () => {
            const code = block.querySelector('code').textContent;

            try {
                // Try modern clipboard API first
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(code);
                    showToast('Copied to clipboard!');
                } else {
                    // Fallback for non-HTTPS or older browsers
                    const textArea = document.createElement('textarea');
                    textArea.value = code;
                    textArea.style.position = 'fixed';
                    textArea.style.left = '-9999px';
                    textArea.style.top = '-9999px';
                    document.body.appendChild(textArea);
                    textArea.focus();
                    textArea.select();

                    const successful = document.execCommand('copy');
                    document.body.removeChild(textArea);

                    if (successful) {
                        showToast('Copied to clipboard!');
                    } else {
                        showToast('Copy failed. Please select and copy manually.');
                    }
                }
            } catch (err) {
                console.error('Failed to copy:', err);
                showToast('Copy failed. Please select and copy manually.');
            }
        });
    });
});

// Toast notification
function showToast(message) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%);
        background: #1e293b;
        color: white;
        padding: 0.75rem 1.5rem;
        border-radius: 8px;
        font-size: 0.9rem;
        z-index: 1000;
        animation: fadeInOut 2s ease;
    `;

    // Add animation keyframes
    if (!document.querySelector('#toast-styles')) {
        const style = document.createElement('style');
        style.id = 'toast-styles';
        style.textContent = `
            @keyframes fadeInOut {
                0% { opacity: 0; transform: translateX(-50%) translateY(20px); }
                15% { opacity: 1; transform: translateX(-50%) translateY(0); }
                85% { opacity: 1; transform: translateX(-50%) translateY(0); }
                100% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}

// Smooth scroll for anchor links (excluding tab hashes)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        const targetId = href.slice(1);

        // Skip if it's a tab target
        if (document.querySelector(`.tab-btn[data-tab="${targetId}"]`)) {
            return;
        }

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
