<template>
  <div>
    <header class="orisa-topbar">
      <div class="orisa-shell">
        <nav class="orisa-nav">
          <a class="orisa-brand" href="#">
            <span class="orisa-brand-mark" />
            <span>Orisa</span>
          </a>

          <div class="orisa-nav-links">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#work">Portfolio</a>
            <a href="#stories">Stories</a>
            <a href="#blog">Blog</a>
          </div>

          <a class="orisa-nav-cta" href="#contact">Let's Talk</a>
        </nav>
      </div>
    </header>

    <main>
      <section class="orisa-hero">
        <div class="orisa-shell">
          <span class="orisa-kicker">B2B Marketing Agency</span>

          <div class="orisa-hero-grid">
            <div class="orisa-hero-copy">
              <h1>Designing with imagination, driven by purpose.</h1>
              <p>
                We shape bold digital experiences for ambitious brands through strategy, visual identity,
                product thinking, and conversion-focused design.
              </p>

              <div class="orisa-actions">
                <a class="orisa-btn orisa-btn-primary" href="#work">Explore All Work</a>
                <a class="orisa-btn orisa-btn-secondary" href="#contact">Get a Free Quote</a>
              </div>

              <div class="orisa-stats">
                <div class="orisa-stat">
                  <strong>38+</strong>
                  <span>Completed projects</span>
                </div>
                <div class="orisa-stat">
                  <strong>10K+</strong>
                  <span>Years of creative practice</span>
                </div>
                <div class="orisa-stat">
                  <strong>98%</strong>
                  <span>Client satisfaction rate</span>
                </div>
                <div class="orisa-stat">
                  <strong>16K+</strong>
                  <span>Brands collaborated with</span>
                </div>
              </div>
            </div>

            <aside class="orisa-note-card">
              <strong>Creative studio for modern brands</strong>
              <p>
                The original template uses a large external asset pack. This version rebuilds the first page
                directly in Vue so it works cleanly inside your app right now.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section id="about" class="orisa-light-section">
        <div class="orisa-shell">
          <div class="orisa-section-head">
            <div>
              <span class="orisa-kicker">About Us</span>
              <h2>We shape animated stories that inspire and engage.</h2>
            </div>
            <p>
              We blend strategy, creativity, and digital craftsmanship to help brands stand out with clarity,
              motion, and meaningful design systems.
            </p>
          </div>

          <div class="orisa-about-grid">
            <article class="orisa-card orisa-card-dark">
              <h3>Creative Expertise</h3>
              <p>
                With over a decade of experience, we build visual systems and campaigns that connect audiences
                to brands in memorable ways.
              </p>
            </article>

            <article class="orisa-card">
              <h3>Experience & Innovation</h3>
              <p class="orisa-card-muted">
                We pair thoughtful UX with sharp execution so every interaction feels premium, useful, and
                ready to convert.
              </p>
            </article>

            <article id="services" class="orisa-card">
              <h3>Our Solutions</h3>
              <div class="orisa-services">
                <div class="orisa-service"><strong>UI/UX Design</strong><span>01</span></div>
                <div class="orisa-service"><strong>Branding</strong><span>02</span></div>
                <div class="orisa-service"><strong>Development</strong><span>03</span></div>
                <div class="orisa-service"><strong>Motion Design</strong><span>04</span></div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="work" class="orisa-dark-section">
        <div class="orisa-shell">
          <div class="orisa-section-head">
            <div>
              <span class="orisa-kicker">Selected Work</span>
              <h2 style="color: var(--orisa-text);">Selected work we're proud of</h2>
            </div>
            <p style="color: var(--orisa-muted);">
              A curated selection of projects where strategy, branding, product design, and visual storytelling
              come together.
            </p>
          </div>

          <div class="orisa-work-grid">
            <article class="orisa-showcase">
              <h3>Noirform</h3>
              <p>Brand art direction and visual identity for a modern digital-first company.</p>
              <div class="orisa-tag-list">
                <span class="orisa-tag">Branding</span>
                <span class="orisa-tag">Web Design</span>
                <span class="orisa-tag">Development</span>
              </div>
            </article>

            <article class="orisa-showcase">
              <h3>Nebula</h3>
              <p>UI/UX and product design for platforms that need elegance, speed, and precision.</p>
              <div class="orisa-tag-list">
                <span class="orisa-tag">UX/UI</span>
                <span class="orisa-tag">Product</span>
                <span class="orisa-tag">Strategy</span>
              </div>
            </article>

            <article class="orisa-showcase">
              <h3>Voidline</h3>
              <p>3D motion branding crafted to feel cinematic, fluid, and unmistakably premium.</p>
              <div class="orisa-tag-list">
                <span class="orisa-tag">3D</span>
                <span class="orisa-tag">Motion</span>
                <span class="orisa-tag">Identity</span>
              </div>
            </article>

            <article class="orisa-showcase">
              <h3>Lumen</h3>
              <p>Startup branding system focused on launch clarity, positioning, and scalable design.</p>
              <div class="orisa-tag-list">
                <span class="orisa-tag">Startup</span>
                <span class="orisa-tag">Visual Identity</span>
                <span class="orisa-tag">Design System</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="stories" class="orisa-dark-section" style="padding-top: 0;">
        <div class="orisa-shell">
          <div class="orisa-panels">
            <article class="orisa-panel">
              <strong>1.8M+</strong>
              <h3>Active live cases</h3>
              <p>We design systems that support real-world launches, campaigns, and product growth.</p>
            </article>

            <article class="orisa-panel">
              <strong>16K+</strong>
              <h3>Trusted partners</h3>
              <p>Brands choose us for a balanced mix of design excellence and functional performance.</p>
            </article>

            <article class="orisa-panel">
              <strong>50K+</strong>
              <h3>Projects crafted</h3>
              <p>Every project is shaped around clarity, momentum, and a strong point of view.</p>
            </article>
          </div>

          <div class="orisa-testimonials">
            <article class="orisa-testimonial">
              <p>
                “They delivered not just a design, but a complete brand experience. Strategic, creative, and
                incredibly detail-oriented.”
              </p>
              <footer>Amelia Wright, Head of Marketing</footer>
            </article>

            <article class="orisa-testimonial">
              <p>
                “The collaboration was seamless from start to finish. Their UX decisions significantly improved
                our product engagement.”
              </p>
              <footer>Lucas Moreno, Product Manager</footer>
            </article>

            <article class="orisa-testimonial">
              <p>
                “A rare combination of technical expertise and artistic vision. The final result felt premium
                and purposeful.”
              </p>
              <footer>Hannah Lee, Creative Director</footer>
            </article>
          </div>
        </div>
      </section>

      <section id="blog" class="orisa-light-section">
        <div class="orisa-shell">
          <div class="orisa-section-head">
            <div>
              <span class="orisa-kicker">Inside Company</span>
              <h2>Latest posts from our blog</h2>
            </div>
            <p>
              A simple editorial block based on the first page so the landing screen already feels complete.
            </p>
          </div>

          <div class="orisa-blog-grid">
            <article class="orisa-post">
              <time datetime="2026-07-03">July 3, 2026</time>
              <h3>Designing digital experiences that connect brands and people</h3>
              <p>Thoughtful design decisions shape stronger products, smoother journeys, and better outcomes.</p>
            </article>

            <article class="orisa-post">
              <time datetime="2026-07-08">July 8, 2026</time>
              <h3>From concept to launch: building products that truly matter</h3>
              <p>Great execution begins with focus, strong systems, and a clear understanding of users.</p>
            </article>

            <article class="orisa-post">
              <time datetime="2026-07-12">July 12, 2026</time>
              <h3>Why strong visual identity is the foundation of modern brands</h3>
              <p>Consistency, distinction, and emotional resonance still win in crowded digital markets.</p>
            </article>
          </div>
        </div>
      </section>
    </main>

    <footer id="contact" class="orisa-footer">
      <div class="orisa-shell">
        <div class="orisa-footer-box">
          <div>
            <span class="orisa-kicker">Contact</span>
            <h2>Let's shape your next idea.</h2>
          </div>

          <div>
            <p>hello@orisa.com</p>
            <p>(212) 555-7398</p>
            <div class="orisa-footer-links">
              <a href="#">Twitter</a>
              <a href="#">Instagram</a>
              <a href="#">LinkedIn</a>
              <a href="#">Behance</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import AppLayout from '@/Layouts/AppLayout.vue';

export default {
  layout: AppLayout,
};
</script>
