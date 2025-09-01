import React, { useState, useEffect, use } from "react";
import { Heart, Shield, Home, Users, Calendar, Clock, Phone, Mail, MapPin, Star, CheckCircle, Sunrise, Coffee, Utensils, Music, Book, Sun, Brush, Leaf } from "lucide-react";
import heroImage from './hero.jpg';
import logo from './logo.png';
import ContactSuccess from "./common-component/ContactSuccess";
// import  gsap  from "gsap";



function Lightbox({ images, index, onClose, onPrev, onNext }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
      <div className="relative max-h-full max-w-4xl">
        <img
          src={images[index].src}
          alt={images[index].alt}
          className="max-h-[80vh] max-w-full rounded-lg object-contain"
        />
        <button
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white hover:bg-white/30 transition-colors"
        >
          ←
        </button>
        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-3 text-white hover:bg-white/30 transition-colors"
        >
          →
        </button>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full bg-white/20 p-2 text-white hover:bg-white/30 transition-colors"
        >
          ×
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/20 px-4 py-2 text-white">
          {index + 1} / {images.length}
        </div>
      </div>
    </div>
  );
}

function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

// Header Component
function Header({ isVisible }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-30 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/90 backdrop-blur-sm'} border-b border-[var(--georgian-light)]`}>
      <Container>
        <nav className="flex items-center justify-between py-4" aria-label="Primary">
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative position: relative">
              {/* <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[var(--georgian-brown)] to-[var(--georgian-accent)] shadow-lg group-hover:shadow-xl transition-shadow duration-300 flex items-center justify-center">
                <div className="h-8 w-8 rounded-xl bg-white/20 flex items-center justify-center">
                  <Home className="h-4 w-4 text-white" />
                </div>
              </div> */}

              <img src={logo} alt="Logo" className="h-20 w-20 object-cover position: static" />


            </div>
            <div>
              {/* <span className="text-xl font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--georgian-brown)] transition-colors">Georgian Oasis</span> */}
              {/* <p className="text-sm text-[var(--georgian-sage)] font-medium">Assisted Living</p> */}
            </div>
          </a>

          <button
            className="md:hidden rounded-xl p-2 hover:bg-[var(--georgian-light)] focus:outline-none focus:ring-4 focus:ring-[var(--georgian-light)] transition-colors"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(o => !o)}
          >
            <span className="sr-only">Toggle menu</span>
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="text-[var(--text-primary)]">
              <path d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>

          <ul id="menu" className={`${open ? 'block' : 'hidden'} absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-[var(--georgian-light)] md:relative md:top-auto md:left-auto md:right-auto md:bg-transparent md:border-0 md:backdrop-blur-none md:flex md:items-center md:gap-8 text-sm font-medium shadow-lg md:shadow-none`}>
            {[
              ["Home", "#home", Home],
              ["Services", "#services", Heart],
              ["Gallery", "#gallery", Users],
              ["Activities", "#activities", Calendar],
              ["About", "#about", Shield],
              ["Contact", "#contact", Phone]
            ].map(([label, href, Icon]) => (
              <li key={label} className="border-b border-[var(--georgian-light)] md:border-0">
                <a className="flex items-center gap-2 px-6 py-4 md:px-0 md:py-2 text-[var(--text-secondary)] hover:text-[var(--georgian-brown)] transition-colors group" href={href}>
                  <Icon className="h-4 w-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                  {label}
                </a>
              </li>
            ))}
            <li className="p-4 md:p-0">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl button-primary px-6 py-3 text-white shadow-lg font-medium">
                <Calendar className="h-4 w-4" />
                <span>Schedule Visit</span>
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}

function Hero({ images, onPrimaryClick, isVisible }) {
  return (
    <section id="home" className="relative isolate overflow-hidden gradient-bg">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <pattern id="tree-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="1" fill="var(--georgian-brown)" opacity="0.3" />
          </pattern>
          <rect width="100" height="100" fill="url(#tree-pattern)" />
        </svg>
      </div>

      <Container className="relative grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:gap-20 section-padding">
        <div data-animate id="hero-content" className={`animate-fade-up ${isVisible['hero-content'] ? 'visible' : ''}`}>
          <div className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[var(--georgian-sage)]/20 to-[var(--georgian-brown)]/20 px-4 py-2 text-[var(--georgian-dark)] border border-[var(--georgian-sage)]/30">
            <div className="h-3 w-3 rounded-full bg-[var(--georgian-sage)] animate-pulse" />
            <span className="font-medium">Compassionate Board & Care</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            Your home away from
            <span className="block text-transparent bg-gradient-to-r from-[var(--georgian-brown)] to-[var(--georgian-accent)] bg-clip-text">home</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-[var(--text-secondary)] leading-relaxed">
            Experience the warmth of Georgian Oasis, where personalized care meets the comfort of home. Our dedicated team provides compassionate support in a beautiful, family-like environment.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={onPrimaryClick}
              className="inline-flex items-center gap-2 rounded-2xl button-primary px-8 py-4 text-white font-medium shadow-xl"
            >
              <Calendar className="h-5 w-5" />
              Schedule a Tour
            </button>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-[var(--georgian-sage)] px-8 py-4 text-[var(--georgian-sage)] hover:bg-[var(--georgian-sage)] hover:text-white transition-all duration-300 font-medium"
            >
              <Heart className="h-5 w-5" />
              Our Services
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              ["24/7", "Expert Care Team", Clock],
              ["Home-cooked", "Nutritious Meals", Utensils],
              ["Licensed", "RCFE Facility", Shield],
            ].map(([title, subtitle, Icon]) => (
              <div key={title} className="flex items-center gap-4 rounded-2xl border border-[var(--georgian-light)] bg-white/60 backdrop-blur-sm p-4 shadow-sm card-hover">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--georgian-brown)]/10">
                  <Icon className="h-6 w-6 text-[var(--georgian-brown)]" />
                </div>
                <div>
                  <p className="font-bold text-[var(--text-primary)]">{title}</p>
                  <p className="text-sm text-[var(--text-secondary)]">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div data-animate id="hero-image" className={`animate-fade-up ${isVisible['hero-image'] ? 'visible' : ''}`}>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[var(--georgian-brown)]/20 to-[var(--georgian-sage)]/20 blur-2xl"></div>
            <img
              src={images[0].src}
              alt={images[0].alt}
              className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-white p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--georgian-sage)]/10">
                  <Star className="h-5 w-5 text-[var(--georgian-sage)] fill-current" />
                </div>
                <div>
                  <p className="font-bold text-[var(--text-primary)]">5-Star</p>
                  <p className="text-xs text-[var(--text-secondary)]">Family Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Trustbar({ isVisible }) {
  return (
    <section className="bg-white border-y border-[var(--georgian-light)]">
      <Container className="py-12">
        <div data-animate id="trustbar" className={`animate-fade-up ${isVisible['trustbar'] ? 'visible' : ''}`}>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              ["Family-Sized", "Maximum 6 residents", Users, "Creating intimate, personalized care"],
              ["Licensed RCFE", "State certified facility", Shield, "Meeting all regulatory standards"],
              ["Community Roots", "Locally owned & operated", Heart, "Deep ties to our neighborhood"],
            ].map(([title, subtitle, Icon, description]) => (
              <div key={title} className="group text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--georgian-brown)] to-[var(--georgian-accent)] shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{title}</h3>
                <p className="text-[var(--text-secondary)] font-medium mb-2">{subtitle}</p>
                <p className="text-sm text-[var(--text-secondary)] opacity-75">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function ComfortHighlights({ isVisible }) {
  const items = [
    {
      title: "Comfortable Living Spaces",
      copy: "Sun-filled rooms with modern amenities, secure bathrooms, and thoughtfully designed common areas that promote independence and dignity.",
      icon: Home,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Community Dining",
      copy: "Fresh, home-style meals prepared daily by our culinary team, accommodating dietary preferences and promoting social connections.",
      icon: Utensils,
      color: "from-green-500 to-green-600"
    },
    {
      title: "Personalized Care",
      copy: "Compassionate assistance with daily activities, medication management, and mobility support—always respecting individual preferences.",
      icon: Heart,
      color: "from-red-500 to-red-600"
    },
  ];

  return (
    <section className="gradient-bg">
      <Container className="section-padding">
        <div data-animate id="comfort-header" className={`animate-fade-up ${isVisible['comfort-header'] ? 'visible' : ''} text-center mb-16`}>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl mb-4">
            Why Families Choose Georgian Oasis
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            Every detail is designed with your loved one's comfort, safety, and happiness in mind
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {items.map((item, index) => (
            <div
              key={item.title}
              data-animate
              id={`comfort-${index}`}
              className={`animate-fade-up ${isVisible[`comfort-${index}`] ? 'visible' : ''} group card-hover`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <article className="relative overflow-hidden rounded-3xl border border-[var(--georgian-light)] bg-white p-8 shadow-lg h-full">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[var(--georgian-brown)] to-[var(--georgian-accent)]"></div>
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--georgian-brown)]/10 group-hover:bg-[var(--georgian-brown)]/20 transition-colors">
                  <item.icon className="h-8 w-8 text-[var(--georgian-brown)]" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4">{item.title}</h3>
                <p className="text-[var(--text-secondary)] leading-relaxed">{item.copy}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-[var(--georgian-brown)] font-medium group-hover:gap-3 transition-all">
                  <span>Learn more</span>
                  <CheckCircle className="h-4 w-4" />
                </div>
              </article>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Services({ isVisible }) {
  const tiers = [
    {
      name: "Independent Living Support",
      description: "For residents who need minimal assistance but enjoy community living",
      icon: Home,
      points: [
        "Private or shared accommodations",
        "Three nutritious meals daily",
        "Housekeeping & laundry services",
        "Social activities & outings",
        "24/7 staff availability",
      ],
      featured: false
    },
    {
      name: "Personalized Assisted Living",
      description: "Comprehensive care tailored to individual needs",
      icon: Heart,
      points: [
        "Medication management & reminders",
        "Personal care assistance",
        "Mobility & transfer support",
        "Regular family care conferences",
        "Health monitoring & coordination",
      ],
      featured: true
    },
    {
      name: "Memory Care Services",
      description: "Specialized support for early to moderate cognitive changes",
      icon: Shield,
      points: [
        "Secure, structured environment",
        "Cognitive stimulation activities",
        "Consistent daily routines",
        "Specialized staff training",
        "Family education & support",
      ],
      featured: false
    },
  ];

  const amenities = [
    "Licensed nursing oversight",
    "Fire safety & emergency systems",
    "Accessible design throughout",
    "Beautiful garden spaces",
    "Family communication portal",
    "Transportation coordination",
  ];

  return (
    <section id="services" className="bg-white">
      <Container className="section-padding">
        <div data-animate id="services-header" className={`animate-fade-up ${isVisible['services-header'] ? 'visible' : ''} max-w-3xl mb-16`}>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl mb-4">
            Comprehensive Care Services
          </h2>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed">
            Our flexible care model adapts to your loved one's changing needs, ensuring they receive exactly the right level of support while maintaining their independence and dignity.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 mb-16">
          {tiers.map((tier, index) => (
            <div
              key={tier.name}
              data-animate
              id={`service-${index}`}
              className={`animate-fade-up ${isVisible[`service-${index}`] ? 'visible' : ''}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <article className={`relative overflow-hidden rounded-3xl border-2 ${tier.featured ? 'border-[var(--georgian-brown)] bg-gradient-to-br from-[var(--georgian-brown)]/5 to-[var(--georgian-accent)]/5' : 'border-[var(--georgian-light)] bg-white'} p-8 shadow-lg card-hover h-full`}>
                {tier.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="rounded-full bg-[var(--georgian-brown)] px-4 py-1 text-xs font-medium text-white">
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--georgian-brown)]/10">
                  <tier.icon className="h-8 w-8 text-[var(--georgian-brown)]" />
                </div>

                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3">{tier.name}</h3>
                <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">{tier.description}</p>

                <ul className="space-y-3 mb-8">
                  {tier.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-[var(--georgian-sage)] mt-0.5 flex-shrink-0" />
                      <span className="text-[var(--text-secondary)] font-medium">{point}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-[var(--georgian-brown)] px-6 py-3 text-[var(--georgian-brown)] hover:bg-[var(--georgian-brown)] hover:text-white transition-all duration-300 font-medium w-full justify-center"
                >
                  <Calendar className="h-4 w-4" />
                  Learn More
                </a>
              </article>
            </div>
          ))}
        </div>

        {/* Additional Amenities Section */}
        <div data-animate id="amenities" className={`animate-fade-up ${isVisible['amenities'] ? 'visible' : ''}`}>
          <div className="rounded-3xl border border-[var(--georgian-light)] bg-gradient-to-br from-[var(--georgian-cream)] to-white p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6 text-center">Additional Amenities</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-3 p-4 rounded-xl bg-white border border-[var(--georgian-light)] shadow-sm">
                  <CheckCircle className="h-5 w-5 text-[var(--georgian-sage)] flex-shrink-0" />
                  <span className="text-[var(--text-secondary)] font-medium">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Gallery({ images, onOpen, isVisible }) {
  return (
    <section id="gallery" className="gradient-bg">
      <Container className="section-padding">
        <div data-animate id="gallery-header" className={`animate-fade-up ${isVisible['gallery-header'] ? 'visible' : ''} text-center mb-16`}>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl mb-4">
            Life at Georgian Oasis
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            Experience the warmth and joy of our community through these glimpses into daily life
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.slice(0, 6).map((img, i) => (
            <div
              key={i}
              data-animate
              id={`gallery-${i}`}
              className={`animate-fade-up ${isVisible[`gallery-${i}`] ? 'visible' : ''} group`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <button
                onClick={() => onOpen(i)}
                className="relative w-full overflow-hidden rounded-2xl focus:outline-none focus:ring-4 focus:ring-[var(--georgian-brown)]/30 card-hover"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-medium text-sm leading-relaxed">{img.alt}</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="rounded-full bg-white/90 p-2">
                    <svg className="h-4 w-4 text-[var(--georgian-brown)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => onOpen(0)}
            className="inline-flex items-center gap-2 rounded-2xl border-2 border-[var(--georgian-brown)] px-8 py-4 text-[var(--georgian-brown)] hover:bg-[var(--georgian-brown)] hover:text-white transition-all duration-300 font-medium"
          >
            <Users className="h-5 w-5" />
            View Full Gallery
          </button>
        </div>
      </Container>
    </section>
  );
}

function Activities({ isVisible }) {
  return (
    <section id="activities" className="bg-white">
      <Container className="section-padding">
        <div data-animate id="activities-header" className={`animate-fade-up ${isVisible['activities-header'] ? 'visible' : ''} text-center mb-16`}>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl mb-4">
            Enriching Daily Activities
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            A variety of activities to keep our residents active, engaged, and happy
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Exercise Classes", "Physical activity tailored to individual abilities", Sunrise],
            ["Arts & Crafts", "Creative sessions to express oneself and relax", Brush],
            ["Gardening", "Grow your own vegetables and flowers in our garden", Leaf],
            ["Music Therapy", "Engage with live music for relaxation and joy", Music],
          ].map(([title, description, Icon], index) => (
            <div
              key={index}
              data-animate
              id={`activity-${index}`}
              className={`animate-fade-up ${isVisible[`activity-${index}`] ? 'visible' : ''} card-hover`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <article className="p-6 rounded-2xl shadow-lg bg-white border border-[var(--georgian-light)] h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 bg-[var(--georgian-brown)]/10 rounded-xl flex items-center justify-center">
                    <Icon className="h-6 w-6 text-[var(--georgian-brown)]" />
                  </div>
                  <h3 className="font-bold text-xl text-[var(--text-primary)]">{title}</h3>
                </div>
                <p className="text-[var(--text-secondary)] leading-relaxed">{description}</p>
              </article>
            </div>
          ))}
        </div>

        <div data-animate id="schedule-info" className={`animate-fade-up ${isVisible['schedule-info'] ? 'visible' : ''} mt-16 text-center`}>
          <div className="rounded-3xl border border-[var(--georgian-light)] bg-gradient-to-br from-[var(--georgian-cream)] to-white p-8 shadow-lg max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--georgian-brown)]/10">
                <Calendar className="h-6 w-6 text-[var(--georgian-brown)]" />
              </div>
              <h3 className="text-2xl font-bold text-[var(--text-primary)]">Daily Schedule</h3>
            </div>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
              Our structured but flexible daily routine includes morning exercises, creative activities, social time, and peaceful evening programs designed to promote wellness and community connection.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl button-primary px-6 py-3 text-white font-medium shadow-lg"
            >
              <Clock className="h-4 w-4" />
              View Full Schedule
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

function About({ isVisible }) {
  return (
    <section id="about" className="gradient-bg">
      <Container className="section-padding">
        <div data-animate id="about-header" className={`animate-fade-up ${isVisible['about-header'] ? 'visible' : ''} text-center mb-16`}>
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl mb-4">
            About Georgian Oasis
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-3xl mx-auto">
            At Georgian Oasis, we offer a unique blend of professional care and homelike comforts, creating a safe, loving environment for our residents
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div data-animate id="about-content" className={`animate-fade-up ${isVisible['about-content'] ? 'visible' : ''}`}>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--georgian-brown)]/10 flex-shrink-0">
                  <Shield className="h-6 w-6 text-[var(--georgian-brown)]" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2 text-[var(--text-primary)]">Licensed & Certified</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    We are a fully licensed Residential Care Facility for the Elderly (RCFE) meeting all state and national standards for safety, care quality, and resident rights.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--georgian-brown)]/10 flex-shrink-0">
                  <Heart className="h-6 w-6 text-[var(--georgian-brown)]" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2 text-[var(--text-primary)]">Compassionate Care</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    Our trained care team is dedicated to providing personalized care with compassion and respect for each individual's needs, preferences, and dignity.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--georgian-brown)]/10 flex-shrink-0">
                  <Users className="h-6 w-6 text-[var(--georgian-brown)]" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-2 text-[var(--text-primary)]">Family-Centered Approach</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    We believe families are essential partners in care. Regular communication, care conferences, and open visitation help maintain strong family connections.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div data-animate id="about-stats" className={`animate-fade-up ${isVisible['about-stats'] ? 'visible' : ''}`}>
            <div className="grid grid-cols-2 gap-6">
              {[
                ["10+", "Years of Experience"],
                ["6", "Maximum Residents"],
                ["24/7", "Care Available"],
                ["100%", "Family Satisfaction"]
              ].map(([stat, label]) => (
                <div key={stat} className="text-center p-6 rounded-2xl bg-white border border-[var(--georgian-light)] shadow-lg card-hover">
                  <div className="text-3xl font-bold text-[var(--georgian-brown)] mb-2">{stat}</div>
                  <div className="text-[var(--text-secondary)] font-medium">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Contact({ formSent, onSubmit }) {
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [displayContactSuccess, setDisplayContactSuccess] = useState(false);
  const displaySuccessMessage = () =>{
    setDisplayContactSuccess(true);
  }
  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    console.log("Form submitted:", formData);
  };

  const handleSubmit = (e) => {
    // e.preventDefault();
    
    onSubmit();

    // Reset form after submission
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 2000);
  };
 
  const handleContactClick = (e) => {
   e.preventDefault();
   console.log('====================================');
   console.log(e);
   console.log('====================================');
    if(!formData.name && !formData.email && !formData.message ){
       console.log("clicked");
      displaySuccessMessage();
    }
    
  }

  return (
    <section id="contact" className="bg-white">
      <Container className="section-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl mb-4">
            Get in Touch
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-3xl mx-auto">
            We'd love to hear from you! Whether you want to schedule a tour or have questions about our services, feel free to reach out
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="order-2 lg:order-1">
            <div className="rounded-3xl border border-[var(--georgian-light)] bg-gradient-to-br from-[var(--georgian-cream)] to-white p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Send us a Message</h3>

              {formSent ? (
                <div className="text-center py-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h4 className="text-xl font-bold text-[var(--text-primary)] mb-2">Thank you for reaching out!</h4>
                  <p className="text-[var(--text-secondary)]">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-[var(--text-primary)] font-medium mb-2">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-[var(--georgian-light)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--georgian-brown)] focus:border-transparent transition-colors"
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-[var(--text-primary)] font-medium mb-2">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-[var(--georgian-light)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--georgian-brown)] focus:border-transparent transition-colors"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-[var(--text-primary)] font-medium mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-[var(--georgian-light)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--georgian-brown)] focus:border-transparent transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-[var(--text-primary)] font-medium mb-2">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-[var(--georgian-light)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--georgian-brown)] focus:border-transparent transition-colors"
                      rows="5"
                      placeholder="Tell us about your needs or questions..."
                      required
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-4 button-primary text-white rounded-xl font-medium shadow-lg flex items-center justify-center gap-2" onClick={handleContactClick}
                  >
                    <Mail className="h-5 w-5" />
                    Send Message
                  </button>
                  {displayContactSuccess ? <ContactSuccess/> : null}
                </form>
              )}
            </div>
          </div>

          {/* Contact Information */}
          <div className="order-1 lg:order-2">
            <div className="space-y-8">
              <div className="rounded-3xl border border-[var(--georgian-light)] bg-white p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--georgian-brown)]/10">
                      <Phone className="h-5 w-5 text-[var(--georgian-brown)]" />
                    </div>
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">Phone</p>
                      <p className="text-[var(--text-secondary)]">(555) 123-4567</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--georgian-brown)]/10">
                      <Mail className="h-5 w-5 text-[var(--georgian-brown)]" />
                    </div>
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">Email</p>
                      <p className="text-[var(--text-secondary)]">info@georgianoasis.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--georgian-brown)]/10">
                      <MapPin className="h-5 w-5 text-[var(--georgian-brown)]" />
                    </div>
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">Address</p>
                      <p className="text-[var(--text-secondary)]">
                        123 Peaceful Lane<br />
                        Garden City, CA 90210
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--georgian-brown)]/10">
                      <Clock className="h-5 w-5 text-[var(--georgian-brown)]" />
                    </div>
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">Visiting Hours</p>
                      <p className="text-[var(--text-secondary)]">
                        Daily: 9:00 AM - 8:00 PM<br />
                        Tours by appointment
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-[var(--georgian-light)] bg-white p-8 shadow-lg">
                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4">Quick Tour Request</h3>
                <p className="text-[var(--text-secondary)] mb-6">
                  Ready to see our facility? Call us directly to schedule a personal tour at your convenience.
                </p>
                <a
                  href="tel:5551234567"
                  className="inline-flex items-center gap-2 rounded-2xl button-primary px-6 py-3 text-white font-medium shadow-lg w-full justify-center"
                >
                  <Phone className="h-5 w-5" />
                  Call Now: (555) 123-4567
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-[var(--georgian-brown)] text-white">
      <Container className="py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              {/* <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center">
                <Home className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold">Georgian Oasis</span>
                <p className="text-sm text-white/80">Assisted Living</p>
              </div> */}
              <img src={logo} alt="Logo" className="h-20 w-20 object-cover position: static" />
            </div>
            <p className="text-white/80 leading-relaxed max-w-md">
              Providing compassionate, personalized care in a warm, home-like environment. Licensed RCFE facility dedicated to enhancing quality of life for our residents and their families.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                ["Services", "#services"],
                ["Gallery", "#gallery"],
                ["Activities", "#activities"],
                ["About", "#about"],
                ["Contact", "#contact"]
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="text-white/80 hover:text-white transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4">Contact</h3>
            <div className="space-y-3 text-white/80">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@georgianoasis.com</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>123 Peaceful Lane<br />Garden City, CA 90210</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 mt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/80">
              &copy; {new Date().getFullYear()} Georgian Oasis. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/80 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/80 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-white/80 hover:text-white transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default function App() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [formSent, setFormSent] = useState(false);
  const [isVisible, setIsVisible] = useState({});

  const images = [
    {
      src: heroImage,
      alt: "Cozy living room with comfortable seating and warm lighting"
    },
    {
      src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
      alt: "Bright dining room where residents enjoy meals together"
    },
    {
      src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop",
      alt: "Beautiful garden area for outdoor relaxation and activities"
    },
    {
      src: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
      alt: "Comfortable private bedroom with natural lighting"
    },
    {
      src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
      alt: "Modern kitchen where nutritious meals are prepared daily"
    },
    {
      src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&h=600&fit=crop",
      alt: "Activity room for games, crafts, and social gatherings"
    }
  ];

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Close lightbox on Escape key
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") setActiveImage((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setActiveImage((i) => (i - 1 + images.length) % images.length);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [images.length]);

  return (
    <div className="min-h-screen text-gray-900 antialiased overflow-x-hidden">
      <style>{`
        :root {
          --georgian-brown: #8B4513;
          --georgian-accent: #CD853F;
          --georgian-sage: #9CAF88;
          --georgian-light: #F5F5DC;
          --georgian-cream: #FFF8DC;
          --georgian-dark: #654321;
          --text-primary: #2D3748;
          --text-secondary: #4A5568;
        }

        .gradient-bg {
          background: linear-gradient(135deg, var(--georgian-cream) 0%, #FFFFFF 100%);
        }

        .button-primary {
          background: linear-gradient(135deg, var(--georgian-brown) 0%, var(--georgian-accent) 100%);
          transition: all 0.3s ease;
        }

        .button-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px -5px rgba(139, 69, 19, 0.3);
        }

        .card-hover {
          transition: all 0.3s ease;
        }

        .card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -10px rgba(139, 69, 19, 0.2);
        }

        .section-padding {
          padding-top: 5rem;
          padding-bottom: 5rem;
        }

        .animate-fade-up {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .animate-fade-up.visible {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          .section-padding {
            padding-top: 3rem;
            padding-bottom: 3rem;
          }
        }
      `}</style>

      {/* Fixed CTA Button */}
      <a
        href="#contact"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[var(--georgian-brown)] to-[var(--georgian-accent)] px-6 py-4 text-white shadow-2xl transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[var(--georgian-light)] md:hidden"
        aria-label="Schedule a visit"
      >
        <Calendar className="h-5 w-5" />
        <span className="font-medium">Schedule Visit</span>
      </a>

      <Header isVisible={isVisible} />
      <main id="content">
        <Hero images={images} onPrimaryClick={() => {
          const el = document.getElementById("contact");
          el?.scrollIntoView({ behavior: "smooth" });
        }} isVisible={isVisible} />
        <Trustbar isVisible={isVisible} />
        <ComfortHighlights isVisible={isVisible} />
        <Services isVisible={isVisible} />
        <Gallery images={images} onOpen={(i) => { setActiveImage(i); setLightboxOpen(true); }} isVisible={isVisible} />
        <Activities isVisible={isVisible} />
        <About isVisible={isVisible} />
        <Contact formSent={formSent} onSubmit={(e) => {
          e.preventDefault();
          setTimeout(() => setFormSent(true), 600);
        }} />
      </main>
      <Footer />

      {lightboxOpen && (
        <Lightbox
          images={images}
          index={activeImage}
          onClose={() => setLightboxOpen(false)}
          onPrev={() => setActiveImage((i) => (i - 1 + images.length) % images.length)}
          onNext={() => setActiveImage((i) => (i + 1) % images.length)}
        />
      )}
    </div>
  );
}