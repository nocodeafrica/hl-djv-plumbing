'use client';

import { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Phone, 
  MessageCircle, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Wrench, 
  Droplet, 
  CheckCircle2, 
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Mail,
  Facebook,
  Instagram,
  Linkedin
} from 'lucide-react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

// --- Content Data ---
const services = [
  {
    title: "Geyser Installations & Repairs",
    desc: "Energy-efficient installations, thermostat replacements, and emergency burst geyser handling.",
    img: "https://images.unsplash.com/photo-1609024894364-fe28e050e18c?w=1200&auto=format&fit=crop&q=80"
  },
  {
    title: "Blocked Drains & CCTV",
    desc: "High-pressure jetting and camera inspections to locate and clear stubborn blockages fast.",
    img: "https://images.unsplash.com/photo-1704037201962-847d7f2ad2dc?w=1200&auto=format&fit=crop&q=80"
  },
  {
    title: "Leak Detection & Pipe Repairs",
    desc: "Non-invasive acoustic leak detection to fix hidden water leaks without destroying your property.",
    img: "https://images.unsplash.com/photo-1752941261767-2577c71261ed?w=1200&auto=format&fit=crop&q=80"
  }
];

const reviews = [
  {
    text: "DJV Plumbing saved our home in Bellville from a burst geyser at 2 AM. The team was professional, fast, and didn't leave a mess. Highly recommended!",
    author: "Sarah Theron",
    area: "Bellville"
  },
  {
    text: "Finally, a plumbing company that actually gives upfront pricing. They fixed a complex drainage issue at our commercial property in the CBD within hours.",
    author: "Sipho Mkhize",
    area: "Cape Town CBD"
  },
  {
    text: "Incredibly neat work on our bathroom renovation. The attention to detail on the pipework and fixture installation was top-tier engineering.",
    author: "Johan van der Merwe",
    area: "Durbanville"
  }
];

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeReview, setActiveReview] = useState(0);

  useGSAP(() => {
    // Check for reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // 1. Hero Entrance Timeline
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl.from('.hero-badge', { opacity: 0, y: -20, duration: 0.6, delay: 0.2 })
          .from('.hero-title', { opacity: 0, y: 60, duration: 1 }, '-=0.4')
          .from('.hero-sub', { opacity: 0, y: 40, duration: 0.8 }, '-=0.6')
          .from('.hero-cta', { opacity: 0, scale: 0.9, duration: 0.6, stagger: 0.1 }, '-=0.4');

    // 2. Parallax on Hero Background
    gsap.to('.hero-bg-img', {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });

    // 3. Counter Animations for Stats
    const counters = gsap.utils.toArray<HTMLElement>('.stat-number');
    counters.forEach((el) => {
      const target = Number(el.dataset.target);
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2.5,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = Math.round(obj.val).toLocaleString() + (el.dataset.suffix || '');
        },
        scrollTrigger: {
          trigger: '.stats-section',
          start: 'top 85%',
        },
      });
    });

    // 4. Section Headings Fade-in
    gsap.utils.toArray<HTMLElement>('.section-heading').forEach(heading => {
      gsap.from(heading, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: heading,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      });
    });

    // 5. Slide-in for About Section
    gsap.from('.about-left', {
      opacity: 0, x: -80, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: '.about-section', start: 'top 70%' }
    });
    gsap.from('.about-right', {
      opacity: 0, x: 80, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: '.about-section', start: 'top 70%' }
    });

    // 6. Staggered Cards for Services
    ScrollTrigger.batch('.service-card', {
      onEnter: (elements) => {
        gsap.from(elements, {
          opacity: 0,
          y: 60,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power2.out',
          overwrite: true
        });
      },
      start: 'top 80%',
    });

    // 7. Scale-up CTA Section
    gsap.from('.cta-block', {
      opacity: 0,
      scale: 0.88,
      duration: 1.2,
      ease: 'back.out(1.4)',
      scrollTrigger: {
        trigger: '.cta-wrapper',
        start: 'top 75%'
      }
    });

    // 8. Timeline Steps Stagger
    gsap.from('.timeline-step', {
      opacity: 0,
      y: 40,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.timeline-section',
        start: 'top 70%'
      }
    });

    // 9. Contact Section Elements
    gsap.from('.contact-left', {
      opacity: 0, y: 40, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-section', start: 'top 75%' }
    });
    gsap.from('.contact-right', {
      opacity: 0, y: 40, duration: 1, delay: 0.2, ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-section', start: 'top 75%' }
    });

  }, { scope: containerRef });

  const nextReview = () => setActiveReview((prev) => (prev + 1) % reviews.length);
  const prevReview = () => setActiveReview((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <div ref={containerRef} className="bg-concrete-100 min-h-screen selection:bg-orange-500 selection:text-white">
      
      {/* 1. HERO SECTION */}
      <section className="hero-section relative min-h-[95vh] flex flex-col md:flex-row bg-white overflow-hidden">
        {/* Left Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-16 lg:px-24 py-20 z-10 bg-white relative">
          <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none"></div>
          
          <div className="hero-badge inline-flex items-center gap-2 bg-orange-50 text-orange-600 px-4 py-2 rounded-full font-medium text-sm mb-8 w-fit border border-orange-100">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
            </span>
            24/7 Emergency Response
          </div>
          
          <h1 className="hero-title text-5xl md:text-6xl lg:text-7xl font-heading text-navy-800 leading-[1.1] mb-6 text-balance">
            Expert Plumbing Services in <span className="text-orange-500">Cape Town.</span>
          </h1>
          
          <p className="hero-sub text-lg md:text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
            From emergency burst pipes to complex commercial installations, DJV Plumbing delivers fast, licensed, and engineered solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="hero-cta group relative inline-flex items-center justify-center px-8 py-4 bg-orange-500 text-white font-semibold rounded-none overflow-hidden transition-all hover:bg-orange-600">
              <span className="relative z-10 flex items-center gap-2">
                Request a Quote <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            <a href="https://wa.me/27716092729" target="_blank" rel="noreferrer" className="hero-cta inline-flex items-center justify-center px-8 py-4 bg-navy-800 text-white font-semibold rounded-none transition-all hover:bg-navy-700 gap-2">
              <MessageCircle size={18} /> WhatsApp Now
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-auto relative overflow-hidden bg-navy-900 clip-path-hero">
          <div className="absolute inset-0 bg-navy-900/20 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1683192004857-9e8f9278b41a?w=1200&auto=format&fit=crop&q=80" 
            alt="Professional plumber working on pipes"
            className="hero-bg-img absolute inset-0 w-full h-[120%] object-cover object-center will-change-transform"
          />
          
          {/* Floating Glass Badge */}
          <div className="absolute bottom-8 right-8 z-20 glass-panel p-4 rounded-xl flex items-center gap-4 max-w-xs hidden md:flex">
            <div className="bg-orange-500 p-3 rounded-full text-white">
              <ShieldCheck size={24} />
            </div>
            <div>
              <p className="text-white font-bold text-sm">100% Licensed</p>
              <p className="text-white/80 text-xs">PIRB Registered Professionals</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST & METRICS BAR */}
      <section className="stats-section relative z-20 -mt-12 md:-mt-16 px-6 md:px-16 lg:px-24">
        <div className="bg-navy-800 shadow-2xl rounded-sm grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-navy-700 border border-navy-700">
          {[
            { label: "Years Experience", value: 10, suffix: "+" },
            { label: "Availability", value: 24, suffix: "/7" },
            { label: "Licensed & Insured", value: 100, suffix: "%" },
            { label: "Cape Town Suburbs", value: 50, suffix: "+" }
          ].map((stat, i) => (
            <div key={i} className="p-8 text-center flex flex-col justify-center items-center">
              <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2 flex items-baseline">
                <span className="stat-number" data-target={stat.value} data-suffix={stat.suffix}>0</span>
              </div>
              <p className="text-navy-200 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT / WHY CHOOSE US */}
      <section className="about-section py-24 md:py-32 px-6 md:px-16 lg:px-24 bg-concrete-100 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image Composition */}
          <div className="about-left relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5]">
            <img 
              src="https://images.unsplash.com/photo-1696074396956-94c8ddb539e2?w=1200&auto=format&fit=crop&q=80" 
              alt="Industrial plumbing installation"
              className="w-[80%] h-[90%] object-cover absolute top-0 left-0 rounded-sm shadow-xl"
            />
            <div className="absolute bottom-0 right-0 w-[55%] h-[50%] p-2 bg-white shadow-2xl z-10 rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1594296496798-b8a374368f32?w=1200&auto=format&fit=crop&q=80" 
                alt="Plumbing tools detail"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -z-10 top-10 -left-10 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl"></div>
          </div>

          {/* Right: Content */}
          <div className="about-right flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[2px] w-12 bg-orange-500"></div>
              <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">Why Choose Us</span>
            </div>
            
            <h2 className="section-heading text-4xl md:text-5xl font-heading text-navy-800 mb-6 leading-tight">
              Built on Trust. <br/>Engineered for Reliability.
            </h2>
            
            <p className="text-gray-600 mb-6 text-lg">
              We are not your average 'fly-by-night' handymen. DJV Plumbing is an established, high-end plumbing firm servicing the greater Cape Town area. We bring architectural precision and rugged reliability to every job.
            </p>
            
            <p className="text-gray-600 mb-10">
              Whether you manage a commercial facility in the CBD or need an urgent geyser replacement in the Northern Suburbs, our PIRB-registered team guarantees upfront pricing, clean execution, and lasting results.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Upfront, transparent quotes—no hidden call-out fees.",
                "Fully licensed, insured, and compliant with SA regulations.",
                "Residential, Commercial, and Industrial expertise."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-orange-500 shrink-0 mt-1" size={20} />
                  <span className="text-navy-800 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <div>
              <img src="https://images.unsplash.com/photo-1562774207-e20d9ad4b566?w=200&auto=format&fit=crop&q=80" alt="Signature" className="h-12 opacity-40 mix-blend-multiply grayscale" />
              <p className="text-sm text-gray-500 mt-2 font-bold">DJV Plumbing Management</p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. CORE SERVICES */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="section-heading text-4xl md:text-5xl font-heading text-navy-800 mb-4">Core Capabilities</h2>
              <p className="section-heading text-gray-600 text-lg">Precision plumbing solutions for complex problems. We deploy advanced technology to fix issues faster and more effectively.</p>
            </div>
            <a href="#contact" className="hidden md:inline-flex items-center gap-2 text-orange-500 font-bold hover:text-orange-600 transition-colors">
              View All Services <ArrowRight size={20} />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {services.map((srv, i) => (
              <div key={i} className="service-card group relative aspect-[3/4] overflow-hidden rounded-sm cursor-pointer bg-navy-900">
                <img 
                  src={srv.img} 
                  alt={srv.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90"></div>
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="transform transition-transform duration-500 translate-y-8 group-hover:translate-y-0">
                    <h3 className="text-2xl font-heading font-bold text-white mb-3">{srv.title}</h3>
                    <p className="text-gray-300 mb-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100 delay-100 line-clamp-3">
                      {srv.desc}
                    </p>
                    <div className="inline-flex items-center gap-2 text-orange-400 font-bold opacity-0 transition-opacity duration-500 group-hover:opacity-100 delay-200">
                      Learn More <ArrowRight size={18} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <a href="#contact" className="inline-flex items-center gap-2 text-orange-500 font-bold">
              View All Services <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* 5. EMERGENCY CALL-OUT */}
      <section className="cta-wrapper py-24 px-6 md:px-16 lg:px-24 bg-concrete-100">
        <div className="cta-block max-w-5xl mx-auto bg-orange-500 rounded-2xl relative overflow-hidden shadow-2xl shadow-orange-500/20">
          <div className="absolute inset-0 bg-wrench-pattern"></div>
          
          <div className="relative z-10 p-10 md:p-16 lg:p-20 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm mb-6">
              <Phone className="text-white" size={32} />
            </div>
            
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
              Burst Pipe? Overflowing Drain?
            </h2>
            <p className="text-orange-100 text-lg md:text-xl mb-10 max-w-2xl">
              Don't let water damage destroy your property. We are on standby 24/7 and dispatch to all Cape Town areas immediately.
            </p>
            
            <a href="tel:+27716092729" className="relative inline-flex group">
              <div className="absolute inset-0 bg-white rounded-full animate-pulse-ring"></div>
              <div className="relative bg-white text-navy-800 px-8 py-5 rounded-full font-heading font-bold text-xl md:text-2xl flex items-center gap-3 transition-transform hover:scale-105 shadow-xl">
                Call 071 609 2729
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 6. HOW WE WORK */}
      <section className="timeline-section py-24 md:py-32 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="section-heading text-4xl md:text-5xl font-heading text-navy-800 mb-4">Our Process</h2>
            <p className="section-heading text-gray-600 max-w-2xl mx-auto text-lg">A streamlined, professional approach designed to eliminate surprises and deliver exact results.</p>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] border-t-2 border-dashed border-gray-300 z-0"></div>

            <div className="grid md:grid-cols-3 gap-12 relative z-10">
              {[
                { icon: Phone, title: "Contact & Assess", desc: "Call or WhatsApp for a quick chat. We'll assess the urgency and schedule a prompt site visit." },
                { icon: MapPin, title: "Transparent Quote", desc: "Our technician inspects the issue and provides a clear, upfront quote with no hidden fees." },
                { icon: Wrench, title: "Expert Fix", desc: "We execute the repair or installation cleanly, efficiently, and to strict SA building codes." }
              ].map((step, i) => (
                <div key={i} className="timeline-step flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-concrete-100 border-4 border-white shadow-lg flex items-center justify-center mb-6 relative">
                    <step.icon className="text-orange-500" size={36} strokeWidth={1.5} />
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-navy-800 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {i + 1}
                    </div>
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-navy-800 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed px-4">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLIENT REVIEWS */}
      <section className="py-24 md:py-32 relative overflow-hidden bg-navy-900">
        {/* Blurred Background Image */}
        <div className="absolute inset-0 z-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1674200861576-bd10243fbdc7?w=1200&auto=format&fit=crop&q=80" 
            alt="Modern bathroom background"
            className="w-full h-full object-cover blur-sm"
          />
          <div className="absolute inset-0 bg-navy-900/60"></div>
        </div>

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="section-heading text-4xl md:text-5xl font-heading text-white mb-4">Client Testimonials</h2>
            <div className="h-1 w-20 bg-orange-500 mx-auto"></div>
          </div>

          <div className="relative bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-16 rounded-2xl">
            <div className="absolute top-8 left-8 text-orange-500/20 font-heading text-9xl leading-none select-none">"</div>
            
            <div className="relative z-10 min-h-[200px] flex flex-col justify-center">
              <p className="text-xl md:text-3xl text-white font-medium leading-relaxed mb-8 text-center italic">
                {reviews[activeReview].text}
              </p>
              
              <div className="flex items-center justify-center gap-4 text-center">
                <div>
                  <h4 className="text-white font-bold text-lg">{reviews[activeReview].author}</h4>
                  <p className="text-orange-400 text-sm uppercase tracking-wider">{reviews[activeReview].area}</p>
                </div>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="flex justify-center gap-4 mt-12">
              <button onClick={prevReview} className="p-3 rounded-full border border-white/20 text-white hover:bg-white hover:text-navy-900 transition-colors">
                <ChevronLeft size={24} />
              </button>
              <button onClick={nextReview} className="p-3 rounded-full border border-white/20 text-white hover:bg-white hover:text-navy-900 transition-colors">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SERVICE AREAS & CONTACT */}
      <section id="contact" className="contact-section py-24 md:py-32 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          
          {/* Left: Contact Form */}
          <div className="contact-left bg-concrete-100 p-8 md:p-12 rounded-lg">
            <h2 className="text-3xl font-heading font-bold text-navy-800 mb-2">Request a Callback</h2>
            <p className="text-gray-600 mb-8">Fill out the form below and our dispatch team will contact you shortly.</p>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="input-wrapper">
                <input type="text" id="name" className="floating-input peer" placeholder=" " required />
                <label htmlFor="name" className="floating-label">Full Name</label>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="input-wrapper">
                  <input type="tel" id="phone" className="floating-input peer" placeholder=" " required />
                  <label htmlFor="phone" className="floating-label">Phone Number</label>
                </div>
                <div className="input-wrapper">
                  <input type="text" id="suburb" className="floating-input peer" placeholder=" " required />
                  <label htmlFor="suburb" className="floating-label">Suburb</label>
                </div>
              </div>

              <div className="input-wrapper">
                <select id="service" className="floating-input peer text-gray-700" required defaultValue="">
                  <option value="" disabled hidden></option>
                  <option value="emergency">Emergency / Burst Pipe</option>
                  <option value="geyser">Geyser Installation/Repair</option>
                  <option value="drain">Blocked Drain</option>
                  <option value="leak">Leak Detection</option>
                  <option value="other">Other / General Plumbing</option>
                </select>
                <label htmlFor="service" className="floating-label">Service Required</label>
              </div>

              <div className="input-wrapper">
                <textarea id="message" rows={4} className="floating-input peer resize-none" placeholder=" "></textarea>
                <label htmlFor="message" className="floating-label">Describe your issue (Optional)</label>
              </div>

              <button type="submit" className="w-full bg-navy-800 text-white font-bold py-4 rounded-sm hover:bg-navy-700 transition-colors flex justify-center items-center gap-2">
                Send Request <ArrowRight size={18} />
              </button>
            </form>
          </div>

          {/* Right: Map & Info */}
          <div className="contact-right flex flex-col justify-center">
            <div className="mb-10">
              <h2 className="text-4xl font-heading font-bold text-navy-800 mb-6">Service Areas</h2>
              <p className="text-lg text-gray-600 leading-relaxed border-l-4 border-orange-500 pl-6">
                Serving the <strong className="text-navy-800">Northern Suburbs</strong>, <strong className="text-navy-800">Southern Suburbs</strong>, <strong className="text-navy-800">Atlantic Seaboard</strong>, and <strong className="text-navy-800">Cape Town CBD</strong>. 
                Our central dispatch ensures rapid response times across the peninsula.
              </p>
            </div>

            <div className="space-y-6">
              <a href="tel:+27716092729" className="flex items-center gap-6 p-4 rounded-lg border border-gray-200 hover:border-orange-500 hover:shadow-md transition-all group bg-white">
                <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-full flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Call Us 24/7</p>
                  <p className="text-xl font-bold text-navy-800">+27 71 609 2729</p>
                </div>
              </a>

              <a href="https://wa.me/27716092729" target="_blank" rel="noreferrer" className="flex items-center gap-6 p-4 rounded-lg border border-gray-200 hover:border-green-500 hover:shadow-md transition-all group bg-white">
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">WhatsApp</p>
                  <p className="text-xl font-bold text-navy-800">Send us photos of the issue</p>
                </div>
              </a>

              <a href="mailto:info@djvplumbing.co.za" className="flex items-center gap-6 p-4 rounded-lg border border-gray-200 hover:border-navy-500 hover:shadow-md transition-all group bg-white">
                <div className="w-12 h-12 bg-navy-50 text-navy-800 rounded-full flex items-center justify-center group-hover:bg-navy-800 group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Email for Quotes</p>
                  <p className="text-xl font-bold text-navy-800">info@djvplumbing.co.za</p>
                </div>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 9. GLOBAL FOOTER */}
      <footer className="relative bg-navy-900 text-white pt-20 pb-10 overflow-hidden">
        {/* Subtle Background Texture */}
        <div className="absolute inset-0 z-0 opacity-10 mix-blend-overlay">
          <img 
            src="https://images.unsplash.com/photo-1562774207-e20d9ad4b566?w=1200&auto=format&fit=crop&q=80" 
            alt="Texture"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            
            {/* Col 1 */}
            <div className="space-y-6">
              <h3 className="text-3xl font-heading font-bold text-white tracking-tighter">
                DJV<span className="text-orange-500">.</span>
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Cape Town's trusted plumbing engineers. Delivering robust, reliable, and compliant solutions for residential and commercial properties.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange-500 transition-colors"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange-500 transition-colors"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange-500 transition-colors"><Linkedin size={18} /></a>
              </div>
            </div>

            {/* Col 2 */}
            <div>
              <h4 className="text-lg font-heading font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'About Us', 'Our Services', 'Testimonials', 'Contact'].map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500/50"></span> {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3 */}
            <div>
              <h4 className="text-lg font-heading font-bold mb-6">Services</h4>
              <ul className="space-y-3">
                {['Geyser Installations', 'Blocked Drains', 'Leak Detection', 'Commercial Plumbing', 'Bathroom Renovations'].map((link, i) => (
                  <li key={i}>
                    <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500/50"></span> {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4 */}
            <div>
              <h4 className="text-lg font-heading font-bold mb-6">Contact Info</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-start gap-3">
                  <MapPin className="text-orange-500 shrink-0 mt-0.5" size={18} />
                  <span>Cape Town, Western Cape, South Africa</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-orange-500 shrink-0" size={18} />
                  <span>+27 71 609 2729</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="text-orange-500 shrink-0" size={18} />
                  <span>info@djvplumbing.co.za</span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="text-orange-500 shrink-0" size={18} />
                  <span>24/7 Emergency Dispatch</span>
                </li>
              </ul>
            </div>

          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              &copy; 2026 DJV Plumbing. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
        
        {/* Large Watermark */}
        <div className="absolute -bottom-10 -right-10 text-[15rem] font-heading font-bold text-white/5 select-none pointer-events-none leading-none z-0">
          DJV
        </div>
      </footer>

    </div>
  );
}
