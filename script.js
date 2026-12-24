// ===================================
// SVS CONSTRUCTIONS - JAVASCRIPT
// Dynamic CMS-driven rendering + Lightbox
// ===================================

// Preloader
function hidePreloader() {
    const preloader = document.querySelector('.preloader');
    if (preloader && !preloader.classList.contains('hide')) {
        preloader.classList.add('hide');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 600);
    }
}

window.addEventListener('load', () => {
    setTimeout(hidePreloader, 1000);
});

// Fallback: Hide preloader after 2.5 seconds regardless
setTimeout(hidePreloader, 2500);

// Store loaded projects for lightbox
let loadedProjects = [];

// Utility: Safe HTML escaping
function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// Fetch JSON helper
async function fetchJson(path) {
    const response = await fetch(path, { cache: 'no-cache' });
    if (!response.ok) {
        throw new Error(`Failed to load ${path}: ${response.status}`);
    }
    return response.json();
}

// ===================================
// RENDERERS
// ===================================

function renderSite(data) {
    if (data.siteTitle) {
        document.title = data.siteTitle;
    }

    const navBrand = document.getElementById('nav-brand-name');
    if (navBrand && data.brandName) navBrand.textContent = data.brandName;

    const navLinksEl = document.getElementById('nav-links');
    if (navLinksEl && Array.isArray(data.navLinks)) {
        navLinksEl.innerHTML = data.navLinks.map((link, i) => `
            <a href="${escapeHtml(link.href)}" class="nav-link${i === 0 ? ' active' : ''}">${escapeHtml(link.label)}</a>
        `).join('');
    }

    // Contact section
    if (data.contact) {
        const c = data.contact;
        const labelEl = document.getElementById('contact-label');
        const titleEl = document.getElementById('contact-title');
        const descEl = document.getElementById('contact-description');
        if (labelEl && c.sectionLabel) labelEl.textContent = c.sectionLabel;
        if (titleEl && c.sectionTitle) titleEl.textContent = c.sectionTitle;
        if (descEl && c.description) descEl.textContent = c.description;

        const detailsEl = document.getElementById('contact-details');
        if (detailsEl) {
            detailsEl.innerHTML = `
                <div class="contact-item">
                    <div class="contact-icon">
                        <i class="fas fa-phone-alt"></i>
                    </div>
                    <div class="contact-content">
                        <h4>Phone</h4>
                        <p>${escapeHtml(c.phone)}</p>
                    </div>
                </div>
                <div class="contact-item">
                    <div class="contact-icon">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <div class="contact-content">
                        <h4>Email</h4>
                        <p>${escapeHtml(c.email)}</p>
                    </div>
                </div>
                <div class="contact-item">
                    <div class="contact-icon">
                        <i class="fas fa-map-marker-alt"></i>
                    </div>
                    <div class="contact-content">
                        <h4>Office Address</h4>
                        <p>${escapeHtml(c.officeName)}</p>
                        <p>${escapeHtml(c.address)}</p>
                    </div>
                </div>
            `;
        }

        const whatsappUrl = `https://wa.me/${encodeURIComponent(c.whatsappNumber)}`;
        const whatsappBtn = document.getElementById('whatsapp-float');
        if (whatsappBtn && c.whatsappNumber) {
            whatsappBtn.href = whatsappUrl;
        }
        const contactWhatsappBtn = document.getElementById('contact-whatsapp-btn');
        if (contactWhatsappBtn && c.whatsappNumber) {
            contactWhatsappBtn.href = whatsappUrl;
        }
    }

    // Social links
    const socialEl = document.getElementById('social-links');
    if (socialEl && Array.isArray(data.socialLinks)) {
        socialEl.innerHTML = data.socialLinks.map(s => `
            <a href="${escapeHtml(s.url)}" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.platform)}">
                <i class="${escapeHtml(s.icon)}"></i>
            </a>
        `).join('');
    }

    // Stats Section (wired with data-target so counter animates properly)
    const statsGrid = document.getElementById('stats-grid');
    if (statsGrid && Array.isArray(data.statsSection)) {
        statsGrid.innerHTML = data.statsSection.map(stat => `
            <div class="stat-box">
                <div class="stat-icon">
                    <i class="${escapeHtml(stat.icon)}"></i>
                </div>
                <div class="stat-value" data-target="${escapeHtml(stat.target)}">0</div>
                <div class="stat-suffix">${escapeHtml(stat.suffix || '+')}</div>
                <div class="stat-title">${escapeHtml(stat.title)}</div>
            </div>
        `).join('');
    }

    // Footer
    const footerLogoImg = document.getElementById('footer-logo-img');
    if (footerLogoImg && data.logo) footerLogoImg.src = data.logo;
    const footerBrand = document.getElementById('footer-brand-name');
    if (footerBrand && data.brandName) footerBrand.textContent = data.brandName;

    if (data.footer) {
        const f = data.footer;
        const footerDesc = document.getElementById('footer-description');
        if (footerDesc) footerDesc.textContent = f.description || '';

        const quickTitle = document.getElementById('footer-quick-title');
        if (quickTitle && f.quickLinksTitle) quickTitle.textContent = f.quickLinksTitle;
        const quickLinks = document.getElementById('footer-quick-links');
        if (quickLinks && Array.isArray(f.quickLinks)) {
            quickLinks.innerHTML = f.quickLinks.map(l => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`).join('');
        }

        const serviceTitle = document.getElementById('footer-services-title');
        if (serviceTitle && f.serviceLinksTitle) serviceTitle.textContent = f.serviceLinksTitle;
        const serviceLinks = document.getElementById('footer-service-links');
        if (serviceLinks && Array.isArray(f.serviceLinks)) {
            serviceLinks.innerHTML = f.serviceLinks.map(l => `<li><a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a></li>`).join('');
        }

        const copyrightEl = document.getElementById('footer-copyright');
        if (copyrightEl && f.copyright) {
            const currentYear = new Date().getFullYear();
            copyrightEl.textContent = f.copyright.replace('2024', currentYear);
        }

        const bottomLinks = document.getElementById('footer-bottom-links');
        if (bottomLinks && Array.isArray(f.bottomLinks)) {
            bottomLinks.innerHTML = f.bottomLinks.map(l => `<a href="${escapeHtml(l.href)}">${escapeHtml(l.label)}</a>`).join('');
        }
    }
}

function renderHero(data) {
    const slidesContainer = document.getElementById('hero-slides-container');
    const imagesContainer = document.getElementById('hero-images-container');
    const dotsContainer = document.getElementById('hero-slider-dots');

    if (!Array.isArray(data.slides)) return;

    if (slidesContainer) {
        slidesContainer.innerHTML = data.slides.map((slide, i) => `
            <div class="hero-content hero-slide${i === 0 ? ' active' : ''}">
                <div class="hero-badge">
                    <span class="badge-line"></span>
                    <span class="badge-text">${escapeHtml(slide.badge)}</span>
                    <span class="badge-line"></span>
                </div>
                <h1 class="hero-title">
                    <span class="title-line">${escapeHtml(slide.titleLine1)}</span>
                    <span class="title-line">${escapeHtml(slide.titleLine2)}</span>
                    <span class="title-line highlight">${escapeHtml(slide.titleHighlight)}</span>
                </h1>
                <p class="hero-description">
                    ${escapeHtml(slide.description)}
                </p>
                <div class="hero-buttons">
                    <a href="${escapeHtml(slide.primaryButtonHref || '#projects')}" class="btn-primary btn-large">${escapeHtml(slide.primaryButtonLabel)}</a>
                    <a href="${escapeHtml(slide.secondaryButtonHref || '#contact')}" class="btn-secondary btn-large">
                        <span>${escapeHtml(slide.secondaryButtonLabel)}</span>
                        <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        `).join('');
    }

    if (imagesContainer) {
        imagesContainer.innerHTML = data.slides.map((slide, i) => `
            <div class="hero-image-container${i === 0 ? ' active' : ''}" data-scroll-parallax>
                <img src="${escapeHtml(slide.image)}" alt="${escapeHtml(slide.imageAlt || 'SVS Construction')}" class="hero-image">
            </div>
        `).join('');
    }

    if (dotsContainer) {
        dotsContainer.innerHTML = data.slides.map((_, i) => `
            <button class="slider-dot${i === 0 ? ' active' : ''}" data-slide="${i}" aria-label="Go to slide ${i + 1}"></button>
        `).join('');
    }
}

function renderAbout(data) {
    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el && val !== undefined) el.textContent = val;
    };

    setText('about-label', data.sectionLabel);
    setText('about-title-line1', data.titleLine1);
    setText('about-title-highlight', data.titleHighlight);
    setText('about-experience-badge', data.experienceBadge);
    setText('about-intro-text', data.introText);
    setText('about-quote-text', data.quote);

    const img = document.getElementById('about-image');
    if (img && data.image) {
        img.src = data.image;
        img.alt = data.imageAlt || 'SVS Construction Project';
    }

    const cta = document.getElementById('about-cta-btn');
    if (cta) {
        if (data.ctaLabel) cta.textContent = data.ctaLabel;
        if (data.ctaHref) cta.href = data.ctaHref;
    }

    const statsRow = document.getElementById('about-stats-row');
    if (statsRow && Array.isArray(data.stats)) {
        statsRow.innerHTML = data.stats.map(stat => `
            <div class="stat-card" data-animate-in>
                <div class="stat-icon">
                    <i class="${escapeHtml(stat.icon)}"></i>
                </div>
                <div class="stat-content">
                    <div class="stat-value">${escapeHtml(stat.value)}</div>
                    <div class="stat-text">${escapeHtml(stat.label)}</div>
                </div>
            </div>
        `).join('');
    }

    const featuresGrid = document.getElementById('about-features-grid');
    if (featuresGrid && Array.isArray(data.features)) {
        featuresGrid.innerHTML = data.features.map(feat => `
            <div class="feature-card" data-animate-in>
                <div class="feature-number">${escapeHtml(feat.number)}</div>
                <div class="feature-icon-wrapper">
                    <i class="${escapeHtml(feat.icon)}"></i>
                </div>
                <h4 class="feature-title">${escapeHtml(feat.title)}</h4>
                <p class="feature-desc">${escapeHtml(feat.description)}</p>
            </div>
        `).join('');
    }
}

function renderServices(data) {
    const labelEl = document.getElementById('services-label');
    const titleEl = document.getElementById('services-title');
    const descEl = document.getElementById('services-description');
    if (labelEl && data.sectionLabel) labelEl.textContent = data.sectionLabel;
    if (titleEl && data.sectionTitle) titleEl.textContent = data.sectionTitle;
    if (descEl && data.sectionDescription) descEl.textContent = data.sectionDescription;

    const grid = document.getElementById('services-grid');
    if (grid && Array.isArray(data.items)) {
        grid.innerHTML = data.items.map(item => `
            <div class="service-card" data-service="${escapeHtml(item.dataService || 'general')}">
                <div class="service-image-bg">
                    <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt || item.title)}">
                </div>
                <div class="service-content">
                    <div class="service-number">${escapeHtml(item.number)}</div>
                    <div class="service-icon">
                        <i class="${escapeHtml(item.icon)}"></i>
                    </div>
                    <h3 class="service-title">${escapeHtml(item.title)}</h3>
                    <p class="service-description">
                        ${escapeHtml(item.description)}
                    </p>
                    <a href="#contact" class="service-link">
                        <span>Learn More</span>
                        <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
                <div class="service-hover-bg"></div>
            </div>
        `).join('');
    }
}

function getYouTubeVideoId(url) {
    if (!url) return '';
    try {
        const u = new URL(url);
        if (u.hostname.includes('youtu.be')) {
            return u.pathname.replace('/', '');
        }
        if (u.hostname.includes('youtube.com')) {
            const v = u.searchParams.get('v');
            if (v) return v;
            if (u.pathname.startsWith('/shorts/')) {
                return u.pathname.split('/shorts/')[1].split('/')[0];
            }
            if (u.pathname.startsWith('/embed/')) {
                return u.pathname.split('/embed/')[1].split('/')[0];
            }
        }
    } catch (_) {}
    return '';
}

function toYouTubeEmbedUrl(url) {
    const id = getYouTubeVideoId(url);
    return id ? `https://www.youtube.com/embed/${id}` : '';
}

function toInstagramEmbedUrl(url) {
    if (!url) return '';
    try {
        const u = new URL(url);
        const path = u.pathname.replace(/\/+$/, '');
        if (path.endsWith('/embed')) return `https://www.instagram.com${path}/`;
        if (path.includes('/p/') || path.includes('/reel/')) {
            return `https://www.instagram.com${path}/embed/`;
        }
        return `https://www.instagram.com${path}/embed/`;
    } catch (_) {}
    return '';
}

async function loadLatestYouTubeVideos(channelId, maxVideos = 9) {
    if (!channelId) return [];
    const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`;
    const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
    try {
        const res = await fetch(apiUrl);
        if (!res.ok) return [];
        const json = await res.json();
        if (json.status !== 'ok' || !Array.isArray(json.items)) return [];
        return json.items.slice(0, maxVideos).map(item => {
            const id = getYouTubeVideoId(item.link || '');
            return {
                title: item.title || 'YouTube Video',
                url: item.link || '',
                thumbnail: item.thumbnail || (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : ''),
                isShort: (item.link || '').includes('/shorts/')
            };
        });
    } catch (err) {
        console.warn('Could not auto-fetch YouTube RSS feed:', err);
        return [];
    }
}

function renderYouTubeGrid(ytGridEl, videos, yt) {
    if (!ytGridEl) return;
    if (!videos.length) {
        ytGridEl.className = 'social-yt-grid single';
        ytGridEl.innerHTML = `
            <a href="${escapeHtml(yt.channelUrl || '#')}" class="social-video-placeholder" target="_blank" rel="noopener noreferrer">
                <div class="yt-play-badge">
                    <i class="fab fa-youtube"></i>
                </div>
                <h4>${escapeHtml(yt.title || 'Watch on YouTube')}</h4>
                <p>Explore our latest project walkthroughs and site tours on YouTube.</p>
            </a>
        `;
        return;
    }

    ytGridEl.className = `social-yt-grid ${videos.length > 1 ? 'multi' : 'single'}`;
    ytGridEl.innerHTML = videos.map(v => {
        const id = getYouTubeVideoId(v.url);
        const thumb = v.thumbnail || (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : '');
        return `
            <a href="${escapeHtml(v.url || yt.channelUrl || '#')}" class="social-video-frame yt-thumb-card" target="_blank" rel="noopener noreferrer">
                <div class="video-aspect yt-thumb-wrap">
                    <img src="${escapeHtml(thumb)}" alt="${escapeHtml(v.title || 'YouTube Video')}" loading="lazy">
                    <div class="yt-thumb-overlay">
                        <span class="yt-thumb-play"><i class="fab fa-youtube"></i></span>
                        ${v.isShort ? '<span class="yt-short-tag">SHORTS</span>' : ''}
                    </div>
                </div>
                <div class="social-video-meta">
                    <h4>${escapeHtml(v.title || '')}</h4>
                </div>
            </a>
        `;
    }).join('');
}

function renderProjects(data) {
    const labelEl = document.getElementById('projects-label');
    const title1El = document.getElementById('projects-title-line1');
    const titleHiEl = document.getElementById('projects-title-highlight');
    const descEl = document.getElementById('projects-description');

    if (labelEl && data.sectionLabel) labelEl.textContent = data.sectionLabel;
    if (title1El && data.titleLine1) title1El.textContent = data.titleLine1;
    if (titleHiEl && data.titleHighlight) titleHiEl.textContent = data.titleHighlight;
    if (descEl && data.sectionDescription) descEl.textContent = data.sectionDescription;

    const masonry = document.getElementById('portfolio-masonry');
    if (!masonry) return;

    // 1. YouTube Spotlight (auto-fetch latest 10 videos/shorts if channelId is set)
    const yt = data.youtube || {};
    const manualVideos = Array.isArray(yt.videos) ? yt.videos.filter(v => v && (v.embedUrl || toYouTubeEmbedUrl(v.url))) : [];
    const maxVideos = parseInt(yt.maxVideos, 10) || 10;

    // 2. Instagram Embed (individual posts if provided, otherwise official profile embed)
    const ig = data.instagram || {};
    const igPosts = Array.isArray(ig.posts) ? ig.posts.filter(Boolean) : [];
    const igEmbedHtml = igPosts.length > 0
        ? igPosts.map(postUrl => `
            <iframe class="social-embed-iframe ig-iframe" src="${escapeHtml(toInstagramEmbedUrl(postUrl))}" title="Instagram Post" frameborder="0" scrolling="no" allowtransparency="true" loading="lazy"></iframe>
        `).join('')
        : `<iframe class="social-embed-iframe ig-iframe" src="${escapeHtml(toInstagramEmbedUrl(ig.profileUrl || 'https://www.instagram.com/svs_constructions_interiors/'))}" title="Instagram Profile Embed" frameborder="0" scrolling="yes" allowtransparency="true" loading="lazy"></iframe>`;

    // 3. Facebook Official Page Plugin Embed (use numeric page ID URL for reliable timeline)
    const fb = data.facebook || {};
    const fbPageUrl = fb.profileUrl || 'https://www.facebook.com/p/SVS-construction-consultants-100063596930303/';
    const fbPluginUrl = 'https://www.facebook.com/100063596930303';
    const fbPluginSrc = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(fbPluginUrl)}&tabs=timeline&width=420&height=520&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`;

    masonry.classList.add('social-showcase-root');
    masonry.innerHTML = `
        <div class="social-yt-spotlight" data-project-fade>
            <div class="social-platform-header">
                <div class="platform-badge yt-badge">
                    <i class="fab fa-youtube"></i>
                    <span>${escapeHtml(yt.title || 'YouTube Project Walkthroughs')}</span>
                </div>
            </div>
            <p class="platform-subtitle">${escapeHtml(yt.subtitle || '')}</p>
            <div class="social-yt-grid single" id="social-yt-grid"></div>
            <div class="social-yt-footer">
                <a href="${escapeHtml(yt.channelUrl || '#')}" class="social-action-pill yt-pill" target="_blank" rel="noopener noreferrer">
                    <i class="fab fa-youtube"></i>
                    <span>${escapeHtml(yt.buttonLabel || 'Visit YouTube Channel')}</span>
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>

        <div class="social-secondary-grid">
            <div class="social-platform-card ig-card" data-project-fade>
                <div class="social-platform-header compact">
                    <div class="platform-badge ig-badge-text">
                        <i class="fab fa-instagram"></i>
                        <span>${escapeHtml(ig.title || 'Instagram')}</span>
                    </div>
                    <span class="platform-card-handle">${escapeHtml(ig.handle || '')}</span>
                </div>
                <div class="social-embed-box">
                    ${igEmbedHtml}
                </div>
                <a href="${escapeHtml(ig.profileUrl || '#')}" class="social-action-pill ig-pill" target="_blank" rel="noopener noreferrer">
                    <i class="fab fa-instagram"></i>
                    <span>${escapeHtml(ig.buttonLabel || 'Follow on Instagram')}</span>
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>

            <div class="social-platform-card fb-card" data-project-fade>
                <div class="social-platform-header compact">
                    <div class="platform-badge fb-badge-text">
                        <i class="fab fa-facebook-f"></i>
                        <span>${escapeHtml(fb.title || 'Facebook')}</span>
                    </div>
                    <span class="platform-card-handle">${escapeHtml(fb.handle || '')}</span>
                </div>
                <div class="social-embed-box fb-embed-box">
                    <iframe class="social-embed-iframe fb-iframe" src="${escapeHtml(fbPluginSrc)}" title="Facebook Page Timeline" frameborder="0" scrolling="yes" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" loading="lazy"></iframe>
                </div>
                <a href="${escapeHtml(fbPageUrl)}" class="social-action-pill fb-pill" target="_blank" rel="noopener noreferrer">
                    <i class="fab fa-facebook-f"></i>
                    <span>${escapeHtml(fb.buttonLabel || 'Visit Facebook Page')}</span>
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `;

    const ytGridEl = document.getElementById('social-yt-grid');
    if (yt.channelId) {
        loadLatestYouTubeVideos(yt.channelId, maxVideos).then(fetched => {
            renderYouTubeGrid(ytGridEl, fetched.length ? fetched : manualVideos, yt);
        });
    } else {
        renderYouTubeGrid(ytGridEl, manualVideos, yt);
    }
}

function renderTestimonials(data) {
    const labelEl = document.getElementById('testimonials-label');
    const titleEl = document.getElementById('testimonials-title');
    const descEl = document.getElementById('testimonials-description');
    if (labelEl && data.sectionLabel) labelEl.textContent = data.sectionLabel;
    if (titleEl && data.sectionTitle) titleEl.textContent = data.sectionTitle;
    if (descEl && data.sectionDescription) descEl.textContent = data.sectionDescription;

    const slider = document.getElementById('testimonials-slider');
    const dotsEl = document.getElementById('testimonials-dots');

    if (slider && Array.isArray(data.items)) {
        slider.innerHTML = data.items.map((item, i) => {
            const starsCount = Math.max(0, Math.min(5, parseInt(item.rating, 10) || 5));
            const starsHtml = '<i class="fas fa-star"></i>'.repeat(starsCount);
            return `
                <div class="testimonial-card${i === 0 ? ' active' : ''}">
                    <div class="testimonial-quote">
                        <i class="fas fa-quote-left"></i>
                    </div>
                    <p class="testimonial-text">
                        "${escapeHtml(item.quote)}"
                    </p>
                    <div class="testimonial-author">
                        <div class="author-avatar">
                            <span>${escapeHtml(item.initials)}</span>
                        </div>
                        <div class="author-info">
                            <h4 class="author-name">${escapeHtml(item.name)}</h4>
                            <p class="author-title">${escapeHtml(item.role)}</p>
                        </div>
                    </div>
                    <div class="testimonial-rating">
                        ${starsHtml}
                    </div>
                </div>
            `;
        }).join('');
    }

    if (dotsEl && Array.isArray(data.items)) {
        dotsEl.innerHTML = data.items.map((_, i) => `
            <span class="dot${i === 0 ? ' active' : ''}"></span>
        `).join('');
    }
}

function renderWhyUs(data) {
    const setText = (id, val) => {
        const el = document.getElementById(id);
        if (el && val !== undefined) el.textContent = val;
    };

    setText('why-label', data.sectionLabel);
    setText('why-title-line1', data.titleLine1);
    setText('why-title-highlight', data.titleHighlight);
    setText('why-description', data.sectionDescription);

    if (data.strategy) {
        const iconEl = document.getElementById('why-strategy-icon');
        if (iconEl && data.strategy.icon) iconEl.className = data.strategy.icon;
        setText('why-strategy-title', data.strategy.title);
        setText('why-strategy-description', data.strategy.description);
    }

    const grid = document.getElementById('why-features-grid');
    if (grid && Array.isArray(data.features)) {
        grid.innerHTML = data.features.map(feat => `
            <div class="why-feature-card" data-animate-in>
                <div class="why-feature-icon">
                    <i class="${escapeHtml(feat.icon)}"></i>
                </div>
                <div class="why-feature-content">
                    <h4 class="why-feature-title">${escapeHtml(feat.title)}</h4>
                    <p class="why-feature-desc">
                        ${escapeHtml(feat.description)}
                    </p>
                </div>
                <div class="feature-number-bg">${escapeHtml(feat.number)}</div>
            </div>
        `).join('');
    }
}

// ===================================
// INTERACTIVE INITIALIZERS
// ===================================

let currentSlide = 0;
let slideInterval;

function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const images = document.querySelectorAll('.hero-image-container');
    const dots = document.querySelectorAll('.slider-dot');

    if (!slides.length || !images.length || !dots.length) return;

    function goToSlide(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;

        slides.forEach(slide => slide.classList.remove('active'));
        images.forEach(img => img.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        slides[index].classList.add('active');
        images[index].classList.add('active');
        dots[index].classList.add('active');

        currentSlide = index;
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        goToSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        goToSlide(currentSlide);
    }

    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 6000);
    }

    goToSlide(0);
    slideInterval = setInterval(nextSlide, 12000);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetInterval();
        });
    });

    const heroContainer = document.querySelector('.hero-container');
    if (heroContainer) {
        heroContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
        heroContainer.addEventListener('mouseleave', () => resetInterval());

        let touchStartX = 0;
        let touchEndX = 0;
        heroContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        heroContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) nextSlide();
                else prevSlide();
                resetInterval();
            }
        }, { passive: true });
    }

    document.addEventListener('keydown', (e) => {
        const lightbox = document.getElementById('projectLightbox');
        if (lightbox && lightbox.classList.contains('open')) return;
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetInterval();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetInterval();
        }
    });
}

function initTestimonialsSlider() {
    let currentTestimonial = 0;
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialSlider = document.querySelector('.testimonials-slider');
    const dots = document.querySelectorAll('.testimonials .dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (!testimonialSlider || testimonialCards.length === 0) return;

    const updateTestimonialSlider = () => {
        testimonialCards.forEach((card, i) => {
            card.classList.remove('active', 'prev', 'next');
            if (dots[i]) dots[i].classList.remove('active');

            let position = i - currentTestimonial;
            if (position < -1) position = testimonialCards.length + position;
            if (position > 1) position = position - testimonialCards.length;

            if (position === 0) {
                card.classList.add('active');
                if (dots[i]) dots[i].classList.add('active');
            } else if (position === -1 || position === testimonialCards.length - 1) {
                card.classList.add('prev');
            } else if (position === 1 || position === -(testimonialCards.length - 1)) {
                card.classList.add('next');
            }
        });
    };

    const nextTestimonial = () => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        updateTestimonialSlider();
    };

    const prevTestimonial = () => {
        currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        updateTestimonialSlider();
    };

    let testimonialInterval = setInterval(nextTestimonial, 4000);
    const resetTestimonialInterval = () => {
        clearInterval(testimonialInterval);
        testimonialInterval = setInterval(nextTestimonial, 4000);
    };

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextTestimonial();
            resetTestimonialInterval();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevTestimonial();
            resetTestimonialInterval();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentTestimonial = index;
            updateTestimonialSlider();
            resetTestimonialInterval();
        });
    });

    const sliderWrapper = document.querySelector('.testimonials-slider-wrapper');
    if (sliderWrapper) {
        sliderWrapper.addEventListener('mouseenter', () => clearInterval(testimonialInterval));
        sliderWrapper.addEventListener('mouseleave', () => {
            testimonialInterval = setInterval(nextTestimonial, 4000);
        });
    }

    updateTestimonialSlider();
    window.addEventListener('resize', updateTestimonialSlider);
}

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        if (navbar) {
            if (currentScroll > 100) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');
        }

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (currentScroll >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinksContainer) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                navLinksContainer.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar')) {
                mobileMenuBtn.classList.remove('active');
                navLinksContainer.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }
}

function initScrollObservers() {
    // About / general scroll-fade observer
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');

                if (entry.target.classList.contains('about-text-column')) {
                    entry.target.querySelectorAll('[data-animate-in]').forEach((card, index) => {
                        setTimeout(() => card.classList.add('animate'), index * 100);
                    });
                }

                if (entry.target.classList.contains('about-visual-column')) {
                    entry.target.querySelectorAll('[data-animate-in]').forEach((card, index) => {
                        setTimeout(() => card.classList.add('animate'), (index + 2) * 150);
                    });
                }
            }
        });
    }, { threshold: 0.15, rootMargin: '0px' });

    document.querySelectorAll('[data-scroll-fade]').forEach(el => aboutObserver.observe(el));

    // Portfolio items observer
    const portfolioObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px' });

    document.querySelectorAll('[data-project-fade]').forEach(item => portfolioObserver.observe(item));

    // Stats counter animation observer
    const animateCounter = (element) => {
        const target = parseInt(element.getAttribute('data-target'), 10);
        if (isNaN(target)) return;
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        updateCounter();
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.stat-value').forEach(stat => {
                    if (!stat.classList.contains('animated')) {
                        animateCounter(stat);
                        stat.classList.add('animated');
                    }
                });
            }
        });
    }, { threshold: 0.35 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) statsObserver.observe(statsSection);

    // Service cards reveal observer
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

    document.querySelectorAll('.service-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(card);
    });
}

function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        document.querySelectorAll('[data-scroll-parallax]').forEach(element => {
            const yPos = -(scrolled * 0.3);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

function initFormsAndScrollTop() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }

    const scrollTopBtn = document.getElementById('scrollTop');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) scrollTopBtn.classList.add('show');
            else scrollTopBtn.classList.remove('show');
        });
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    document.querySelectorAll('.form-input').forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', function() {
            if (this.value === '') this.parentElement.classList.remove('focused');
        });
    });
}

function initButtonRipples() {
    const style = document.createElement('style');
    style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
        button.addEventListener('click', function(e) {
            if (!this.classList.contains('loading')) {
                const ripple = document.createElement('span');
                ripple.classList.add('ripple');
                this.appendChild(ripple);
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
                ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
                setTimeout(() => ripple.remove(), 600);
            }
        });
    });
}

let customCursorEl = null;

function initCustomCursor() {
    if (!customCursorEl) {
        customCursorEl = document.createElement('div');
        customCursorEl.classList.add('custom-cursor');
        document.body.appendChild(customCursorEl);

        document.addEventListener('mousemove', (e) => {
            customCursorEl.style.left = e.clientX + 'px';
            customCursorEl.style.top = e.clientY + 'px';
        });

        const cursorStyle = document.createElement('style');
        cursorStyle.textContent = `
            .custom-cursor {
                width: 20px;
                height: 20px;
                border: 2px solid var(--primary-gold, #C9A962);
                border-radius: 50%;
                position: fixed;
                pointer-events: none;
                z-index: 99999;
                transition: transform 0.2s ease;
                display: none;
            }
            @media (min-width: 1024px) {
                .custom-cursor { display: block; }
                body, a, button { cursor: none; }
            }
            .custom-cursor.hover {
                transform: scale(1.5);
                background: rgba(201, 169, 98, 0.1);
            }
        `;
        document.head.appendChild(cursorStyle);
    }

    document.querySelectorAll('a, button, .service-card, .portfolio-item, .portfolio-link').forEach(el => {
        el.addEventListener('mouseenter', () => customCursorEl.classList.add('hover'));
        el.addEventListener('mouseleave', () => customCursorEl.classList.remove('hover'));
    });
}

// ===================================
// PROJECT GALLERY LIGHTBOX MODAL
// ===================================

function injectLightboxStyles() {
    const lightboxStyle = document.createElement('style');
    lightboxStyle.textContent = `
        .project-lightbox {
            position: fixed;
            inset: 0;
            z-index: 10000;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 1.5rem;
        }
        .project-lightbox.open {
            display: flex;
        }
        .lightbox-backdrop {
            position: absolute;
            inset: 0;
            background: rgba(7, 16, 36, 0.92);
            backdrop-filter: blur(8px);
        }
        .lightbox-dialog {
            position: relative;
            z-index: 1;
            width: 100%;
            max-width: 980px;
            background: linear-gradient(145deg, #0e2046, #09152e);
            border: 1px solid rgba(201, 169, 98, 0.45);
            border-radius: 14px;
            padding: 1.5rem;
            box-shadow: 0 30px 80px rgba(0, 0, 0, 0.6);
            color: #fff;
        }
        .lightbox-close {
            position: absolute;
            top: 1rem;
            right: 1rem;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: 1px solid rgba(201, 169, 98, 0.6);
            background: rgba(201, 169, 98, 0.12);
            color: #C9A962;
            font-size: 1.1rem;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .lightbox-close:hover {
            background: #C9A962;
            color: #09152e;
        }
        .lightbox-header {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 1rem;
            padding-right: 3rem;
        }
        .lightbox-number {
            font-family: 'Playfair Display', serif;
            font-size: 2rem;
            font-weight: 700;
            color: #C9A962;
            line-height: 1;
        }
        .lightbox-title {
            font-family: 'Playfair Display', serif;
            font-size: 1.5rem;
            margin: 0;
            color: #fff;
        }
        .lightbox-category {
            margin: 0.2rem 0 0;
            font-size: 0.9rem;
            color: rgba(255, 255, 255, 0.7);
        }
        .lightbox-stage {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(0, 0, 0, 0.35);
            border-radius: 10px;
            overflow: hidden;
            min-height: 300px;
            max-height: 65vh;
        }
        .lightbox-stage img {
            max-width: 100%;
            max-height: 65vh;
            object-fit: contain;
            display: block;
        }
        .lightbox-nav {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 44px;
            height: 44px;
            border-radius: 50%;
            border: 1px solid rgba(201, 169, 98, 0.7);
            background: rgba(9, 21, 46, 0.8);
            color: #C9A962;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s ease;
        }
        .lightbox-nav:hover {
            background: #C9A962;
            color: #09152e;
        }
        .lightbox-prev { left: 1rem; }
        .lightbox-next { right: 1rem; }
        .lightbox-footer {
            margin-top: 0.85rem;
            text-align: center;
            font-size: 0.9rem;
            color: #C9A962;
            letter-spacing: 0.08em;
        }
        .portfolio-item {
            cursor: pointer;
        }
        .whatsapp-cta-card {
            height: 100%;
            min-height: 380px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 3rem 2.25rem;
            border-radius: 16px;
            background: linear-gradient(145deg, rgba(14, 32, 70, 0.92), rgba(9, 21, 46, 0.96));
            border: 1px solid rgba(201, 169, 98, 0.35);
            box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
        }
        .whatsapp-cta-icon {
            width: 84px;
            height: 84px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2.75rem;
            color: #25D366;
            background: rgba(37, 211, 102, 0.12);
            border: 2px solid rgba(37, 211, 102, 0.45);
            margin-bottom: 1.5rem;
            box-shadow: 0 0 30px rgba(37, 211, 102, 0.2);
        }
        .whatsapp-cta-title {
            font-family: 'Playfair Display', serif;
            font-size: 1.9rem;
            color: #fff;
            margin: 0 0 0.85rem;
        }
        .whatsapp-cta-text {
            color: rgba(255, 255, 255, 0.78);
            font-size: 1rem;
            line-height: 1.7;
            max-width: 420px;
            margin: 0 0 2rem;
        }
        .btn-whatsapp-large {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.75rem;
            width: 100%;
            max-width: 340px;
            padding: 1.1rem 2rem;
            border-radius: 50px;
            background: linear-gradient(135deg, #25D366, #1da851);
            color: #fff;
            font-weight: 700;
            font-size: 1.05rem;
            letter-spacing: 0.03em;
            text-decoration: none;
            box-shadow: 0 12px 30px rgba(37, 211, 102, 0.35);
            transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .btn-whatsapp-large i {
            font-size: 1.45rem;
        }
        .btn-whatsapp-large:hover {
            transform: translateY(-3px);
            box-shadow: 0 18px 40px rgba(37, 211, 102, 0.5);
        }
        .whatsapp-cta-meta {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 1.5rem;
            margin-top: 1.75rem;
            font-size: 0.88rem;
            color: #C9A962;
        }
        .whatsapp-cta-meta i {
            margin-right: 0.35rem;
        }
        /* Bigger Social Icons in Get In Touch */
        .contact .social-links {
            display: flex;
            gap: 1.25rem;
            margin-top: 2rem;
        }
        .contact .social-link {
            width: 58px;
            height: 58px;
            font-size: 1.65rem;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
        }
        .contact .social-link:hover {
            transform: translateY(-4px) scale(1.06);
            box-shadow: 0 10px 25px rgba(201, 169, 98, 0.35);
        }
        /* Social Showcase (YouTube main + Instagram & Facebook) */
        .portfolio-masonry.social-showcase-root {
            display: flex;
            flex-direction: column;
            gap: 2.25rem;
            max-width: 1100px;
            margin: 0 auto;
        }
        .social-yt-spotlight {
            background: linear-gradient(145deg, rgba(14, 32, 70, 0.94), rgba(9, 21, 46, 0.98));
            border: 1px solid rgba(201, 169, 98, 0.4);
            border-radius: 18px;
            padding: 2.25rem;
            box-shadow: 0 25px 65px rgba(0, 0, 0, 0.35);
        }
        .social-platform-header {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            margin-bottom: 0.5rem;
        }
        .platform-badge {
            display: inline-flex;
            align-items: center;
            gap: 0.65rem;
            font-family: 'Playfair Display', serif;
            font-size: 1.65rem;
            font-weight: 700;
            color: #fff;
        }
        .yt-badge i {
            color: #FF0000;
            font-size: 2rem;
        }
        .platform-link {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            color: #C9A962;
            font-weight: 600;
            font-size: 0.95rem;
            text-decoration: none;
        }
        .platform-link:hover {
            text-decoration: underline;
        }
        .platform-subtitle {
            color: rgba(255, 255, 255, 0.75);
            margin: 0 0 1.5rem;
            font-size: 0.98rem;
        }
        .social-yt-grid {
            display: grid;
            gap: 1.5rem;
        }
        .social-yt-grid.multi {
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        }
        .social-video-frame {
            background: rgba(0, 0, 0, 0.35);
            border-radius: 12px;
            overflow: hidden;
            border: 1px solid rgba(201, 169, 98, 0.25);
        }
        .video-aspect {
            position: relative;
            padding-bottom: 56.25%;
            height: 0;
        }
        .video-aspect iframe {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }
        .social-video-meta {
            padding: 1rem 1.25rem;
        }
        .social-video-meta h4 {
            margin: 0 0 0.35rem;
            color: #fff;
            font-size: 1.05rem;
        }
        .social-video-meta p {
            margin: 0;
            color: rgba(255, 255, 255, 0.72);
            font-size: 0.9rem;
        }
        .social-video-placeholder {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 3.5rem 2rem;
            border-radius: 14px;
            background: radial-gradient(circle at top, rgba(255, 0, 0, 0.14), rgba(0, 0, 0, 0.35));
            border: 1px dashed rgba(201, 169, 98, 0.45);
            text-decoration: none;
            color: #fff;
            transition: transform 0.25s ease, border-color 0.25s ease;
        }
        .social-video-placeholder:hover {
            transform: translateY(-3px);
            border-color: #C9A962;
        }
        .yt-play-badge {
            width: 82px;
            height: 82px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(255, 0, 0, 0.15);
            border: 2px solid rgba(255, 0, 0, 0.55);
            color: #FF0000;
            font-size: 2.5rem;
            margin-bottom: 1.25rem;
        }
        .social-video-placeholder h4 {
            font-family: 'Playfair Display', serif;
            font-size: 1.4rem;
            margin: 0 0 0.5rem;
        }
        .social-video-placeholder p {
            color: rgba(255, 255, 255, 0.75);
            max-width: 480px;
            margin: 0 0 1.5rem;
        }
        .social-secondary-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1.75rem;
        }
        .social-platform-card {
            background: linear-gradient(145deg, rgba(14, 32, 70, 0.92), rgba(9, 21, 46, 0.96));
            border: 1px solid rgba(201, 169, 98, 0.35);
            border-radius: 16px;
            padding: 2.25rem 2rem;
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.28);
            transition: transform 0.25s ease, border-color 0.25s ease;
        }
        .social-platform-card:hover {
            transform: translateY(-4px);
            border-color: #C9A962;
        }
        .platform-card-icon {
            width: 72px;
            height: 72px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 2.1rem;
            margin-bottom: 1.15rem;
        }
        .ig-icon {
            color: #E4405F;
            background: rgba(228, 64, 95, 0.14);
            border: 2px solid rgba(228, 64, 95, 0.45);
        }
        .fb-icon {
            color: #1877F2;
            background: rgba(24, 119, 242, 0.14);
            border: 2px solid rgba(24, 119, 242, 0.45);
        }
        .platform-card-title {
            font-family: 'Playfair Display', serif;
            font-size: 1.55rem;
            color: #fff;
            margin: 0 0 0.25rem;
        }
        .platform-card-handle {
            color: #C9A962;
            font-size: 0.92rem;
            font-weight: 600;
            margin: 0 0 0.9rem;
        }
        .platform-card-desc {
            color: rgba(255, 255, 255, 0.76);
            font-size: 0.95rem;
            line-height: 1.6;
            margin: 0 0 1.5rem;
            max-width: 360px;
        }
        .social-action-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.6rem;
            padding: 0.85rem 1.6rem;
            border-radius: 50px;
            color: #fff;
            font-weight: 600;
            font-size: 0.95rem;
            text-decoration: none;
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .social-action-pill:hover {
            transform: translateY(-2px);
        }
        .yt-pill {
            background: linear-gradient(135deg, #FF0000, #cc0000);
            box-shadow: 0 10px 25px rgba(255, 0, 0, 0.28);
        }
        .ig-pill {
            background: linear-gradient(135deg, #E4405F, #C13584);
            box-shadow: 0 10px 25px rgba(228, 64, 95, 0.28);
        }
        .fb-pill {
            background: linear-gradient(135deg, #1877F2, #0d5bd9);
            box-shadow: 0 10px 25px rgba(24, 119, 242, 0.28);
        }
        .social-platform-header.compact {
            width: 100%;
            margin-bottom: 1rem;
        }
        .ig-badge-text i {
            color: #E4405F;
            font-size: 1.7rem;
        }
        .fb-badge-text i {
            color: #1877F2;
            font-size: 1.6rem;
        }
        .social-embed-box {
            width: 100%;
            background: #fff;
            border-radius: 12px;
            overflow: hidden;
            margin-bottom: 1.25rem;
            min-height: 460px;
            display: flex;
            flex-direction: column;
            align-items: center;
            border: 1px solid rgba(201, 169, 98, 0.25);
        }
        .social-embed-iframe {
            width: 100%;
            border: none;
            display: block;
            background: #fff;
        }
        .ig-iframe {
            height: 520px;
        }
        .social-yt-footer {
            display: flex;
            justify-content: center;
            margin-top: 1.75rem;
        }
        .yt-thumb-card {
            display: block;
            text-decoration: none;
            transition: transform 0.25s ease, border-color 0.25s ease;
        }
        .yt-thumb-card:hover {
            transform: translateY(-4px);
            border-color: #C9A962;
        }
        .yt-thumb-wrap img {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        .yt-thumb-overlay {
            position: absolute;
            inset: 0;
            background: rgba(0, 0, 0, 0.25);
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.25s ease;
        }
        .yt-thumb-card:hover .yt-thumb-overlay {
            background: rgba(0, 0, 0, 0.45);
        }
        .yt-thumb-play {
            width: 58px;
            height: 58px;
            border-radius: 50%;
            background: rgba(255, 0, 0, 0.9);
            color: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.6rem;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
            transition: transform 0.25s ease;
        }
        .yt-thumb-card:hover .yt-thumb-play {
            transform: scale(1.1);
        }
        .yt-short-tag {
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(255, 0, 0, 0.9);
            color: #fff;
            font-size: 0.7rem;
            font-weight: 700;
            padding: 0.2rem 0.55rem;
            border-radius: 4px;
            letter-spacing: 0.06em;
        }
        .fb-iframe {
            height: 520px;
            max-width: 420px;
        }
    `;
    document.head.appendChild(lightboxStyle);
}

function initProjectLightbox() {
    injectLightboxStyles();

    const modal = document.getElementById('projectLightbox');
    const backdrop = document.getElementById('lightboxBackdrop');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    const imgEl = document.getElementById('lightboxImage');
    const numEl = document.getElementById('lightboxNumber');
    const titleEl = document.getElementById('lightboxTitle');
    const catEl = document.getElementById('lightboxCategory');
    const counterEl = document.getElementById('lightboxCounter');

    if (!modal || !imgEl) return;

    let activeGallery = [];
    let activeIndex = 0;

    function updateView() {
        if (!activeGallery.length) return;
        imgEl.src = activeGallery[activeIndex];
        counterEl.textContent = `${activeIndex + 1} / ${activeGallery.length}`;
        const showNav = activeGallery.length > 1;
        prevBtn.style.display = showNav ? 'flex' : 'none';
        nextBtn.style.display = showNav ? 'flex' : 'none';
    }

    function openLightbox(project) {
        const gallery = Array.isArray(project.galleryImages) && project.galleryImages.length > 0
            ? project.galleryImages.filter(Boolean)
            : [project.coverImage];

        activeGallery = gallery;
        activeIndex = 0;
        numEl.textContent = project.number || '';
        titleEl.textContent = project.title || '';
        catEl.textContent = project.category || '';
        imgEl.alt = project.alt || project.title || 'Project image';

        updateView();
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function showPrev() {
        if (activeGallery.length < 2) return;
        activeIndex = (activeIndex - 1 + activeGallery.length) % activeGallery.length;
        updateView();
    }

    function showNext() {
        if (activeGallery.length < 2) return;
        activeIndex = (activeIndex + 1) % activeGallery.length;
        updateView();
    }

    document.querySelectorAll('.portfolio-item, .portfolio-link').forEach(el => {
        el.addEventListener('click', (e) => {
            const idx = parseInt(el.getAttribute('data-project-index'), 10);
            if (!isNaN(idx) && loadedProjects[idx]) {
                e.preventDefault();
                openLightbox(loadedProjects[idx]);
            }
        });
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const idx = parseInt(el.getAttribute('data-project-index'), 10);
                if (!isNaN(idx) && loadedProjects[idx]) {
                    e.preventDefault();
                    openLightbox(loadedProjects[idx]);
                }
            }
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (backdrop) backdrop.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    if (nextBtn) nextBtn.addEventListener('click', showNext);

    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        else if (e.key === 'ArrowLeft') showPrev();
        else if (e.key === 'ArrowRight') showNext();
    });
}

// ===================================
// BOOTSTRAP
// ===================================

async function bootstrapSite() {
    try {
        const [site, hero, about, services, projects, testimonials, whyUs] = await Promise.all([
            fetchJson('content/site.json'),
            fetchJson('content/hero.json'),
            fetchJson('content/about.json'),
            fetchJson('content/services.json'),
            fetchJson('content/projects.json'),
            fetchJson('content/testimonials.json'),
            fetchJson('content/why-us.json')
        ]);

        renderSite(site);
        renderHero(hero);
        renderAbout(about);
        renderServices(services);
        renderProjects(projects);
        renderTestimonials(testimonials);
        renderWhyUs(whyUs);
    } catch (error) {
        console.error('Error loading site content from /content/*.json:', error);
    } finally {
        initNavigation();
        initHeroSlider();
        initTestimonialsSlider();
        initParallax();
        initScrollObservers();
        initFormsAndScrollTop();
        initButtonRipples();
        initProjectLightbox();
        initCustomCursor();
    }
}

console.log('%cSVS Constructions', 'color: #C9A962; font-size: 24px; font-weight: bold;');
console.log('%cBuilding Excellence, One Project at a Time', 'color: #B8B8B8; font-size: 14px;');

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapSite);
} else {
    bootstrapSite();
}
