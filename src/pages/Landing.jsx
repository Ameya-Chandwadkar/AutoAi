import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';

const features = [
    {
        num: '01',
        title: 'GARAGE',
        sub: 'All your vehicles in one pit stop',
        desc: 'Add every car, bike, or vehicle you own. Track fuel type, mileage, purchase date, and registration. Your entire fleet at a glance.',
        icon: '🚗'
    },
    {
        num: '02',
        title: 'VAULT',
        sub: 'Zero paperwork chaos',
        desc: 'Upload and store RC, Insurance, PUC, and Driving License documents to the cloud. Access them anywhere — no more digging through glove boxes.',
        icon: '📄'
    },
    {
        num: '03',
        title: 'SERVICE LOGS',
        sub: 'Full maintenance history',
        desc: 'Log every oil change, brake service, tire rotation, and general service. Attach invoices, track costs, and set next-service dates.',
        icon: '🔧'
    },
    {
        num: '04',
        title: 'ALERTS',
        sub: 'Never miss a deadline',
        desc: 'Set smart reminders for insurance renewals, PUC tests, and scheduled services. Priority levels, repeat schedules, and completion tracking built in.',
        icon: '🔔'
    },
];

const stats = [
    { value: '5', label: 'Vehicle types supported' },
    { value: '6', label: 'Service categories' },
    { value: '5', label: 'Document types stored' },
    { value: '∞', label: 'Vehicles per account' },
];

const Landing = () => {
    const navigate = useNavigate();
    const heroRef = useRef(null);

    // Parallax on hero text
    useEffect(() => {
        const handleScroll = () => {
            if (heroRef.current) {
                heroRef.current.style.transform = `translateY(${window.scrollY * 0.25}px)`;
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="land">

            {/* ── NAV ── */}
            <nav className="land-nav">
                <div className="land-nav-logo">
                    <span className="land-nav-dot"></span>
                    VAHANSATHI
                </div>
                <div className="land-nav-links">
                    <button className="land-btn-ghost" onClick={() => navigate('/login')}>Sign In</button>
                    <button className="land-btn-solid" onClick={() => navigate('/register')}>Get Started</button>
                </div>
            </nav>

            {/* ── HERO ── */}
            <section className="land-hero">
                <div className="land-hero-bg">
                    <div className="land-hero-grid"></div>
                    <div className="land-hero-glow"></div>
                </div>

                <div className="land-hero-content" ref={heroRef}>
                    <div className="land-eyebrow">Vehicle Management Platform</div>
                    <h1 className="land-hero-title">
                        <span className="land-title-outline">YOUR</span>
                        <span className="land-title-solid"> VEHICLES.</span>
                        <br />
                        <span className="land-title-outline">YOUR</span>
                        <span className="land-title-solid"> RULES.</span>
                    </h1>
                    <p className="land-hero-sub">
                        One dashboard to own, track, and manage every vehicle<br />
                        you've ever driven — documents, services, alerts and all.
                    </p>
                    <div className="land-hero-cta">
                        <button className="land-btn-hero" onClick={() => navigate('/register')}>
                            Start for free
                            <span className="land-btn-arrow">→</span>
                        </button>
                        <button className="land-btn-secondary" onClick={() => navigate('/login')}>
                            Already have an account
                        </button>
                    </div>
                </div>

                <div className="land-scroll-hint">
                    <span>SCROLL</span>
                    <div className="land-scroll-line"></div>
                </div>
            </section>

            {/* ── STATS BAR ── */}
            <section className="land-stats">
                {stats.map((s, i) => (
                    <div key={i} className="land-stat">
                        <span className="land-stat-value">{s.value}</span>
                        <span className="land-stat-label">{s.label}</span>
                    </div>
                ))}
            </section>

            {/* ── FEATURES ── */}
            <section className="land-features">
                <div className="land-section-header">
                    <div className="land-section-tag">WHAT YOU GET</div>
                    <h2 className="land-section-title">Built for every<br />car owner in India</h2>
                </div>

                <div className="land-features-grid">
                    {features.map((f, i) => (
                        <div key={i} className="land-feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="land-feature-top">
                                <span className="land-feature-num">{f.num}</span>
                                <span className="land-feature-icon">{f.icon}</span>
                            </div>
                            <h3 className="land-feature-title">{f.title}</h3>
                            <p className="land-feature-sub">{f.sub}</p>
                            <p className="land-feature-desc">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── MARQUEE STRIP ── */}
            <div className="land-marquee-wrap">
                <div className="land-marquee">
                    {Array(3).fill(null).map((_, i) => (
                        <span key={i} className="land-marquee-inner">
                            GARAGE&nbsp;&nbsp;/&nbsp;&nbsp;VAULT&nbsp;&nbsp;/&nbsp;&nbsp;SERVICE LOGS&nbsp;&nbsp;/&nbsp;&nbsp;ALERTS&nbsp;&nbsp;/&nbsp;&nbsp;
                        </span>
                    ))}
                </div>
            </div>

            {/* ── HOW IT WORKS ── */}
            <section className="land-how">
                <div className="land-section-header">
                    <div className="land-section-tag">HOW IT WORKS</div>
                    <h2 className="land-section-title">Up and running<br />in 3 steps</h2>
                </div>

                <div className="land-steps">
                    <div className="land-step">
                        <div className="land-step-num">1</div>
                        <div className="land-step-line"></div>
                        <h4 className="land-step-title">Create your account</h4>
                        <p className="land-step-desc">Register in seconds. Upload a profile picture. No credit card needed.</p>
                    </div>
                    <div className="land-step">
                        <div className="land-step-num">2</div>
                        <div className="land-step-line"></div>
                        <h4 className="land-step-title">Add your vehicles</h4>
                        <p className="land-step-desc">Enter your car's brand, model, year, registration number, and fuel type.</p>
                    </div>
                    <div className="land-step">
                        <div className="land-step-num">3</div>
                        <div className="land-step-line"></div>
                        <h4 className="land-step-title">Track everything</h4>
                        <p className="land-step-desc">Upload documents, log services, set reminders. Stay ahead of every deadline.</p>
                    </div>
                </div>
            </section>

            {/* ── CTA BAND ── */}
            <section className="land-cta-band">
                <div className="land-cta-band-bg"></div>
                <div className="land-cta-band-content">
                    <h2 className="land-cta-title">READY TO TAKE<br />CONTROL?</h2>
                    <p className="land-cta-desc">Join thousands of vehicle owners who stopped losing track of renewals, services, and documents.</p>
                    <div className="land-hero-cta">
                        <button className="land-btn-hero" onClick={() => navigate('/register')}>
                            Create free account
                            <span className="land-btn-arrow">→</span>
                        </button>
                        <button className="land-btn-secondary" onClick={() => navigate('/login')}>
                            Sign in instead
                        </button>
                    </div>
                </div>
            </section>

            {/* ── FOOTER ── */}
            <footer className="land-footer">
                <div className="land-footer-logo">VAHANSATHI</div>
                <p className="land-footer-copy">© {new Date().getFullYear()} Vahansathi. Built for India's roads.</p>
            </footer>
        </div>
    );
};

export default Landing;
