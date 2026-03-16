# MADS Creations — Luxury Interior Design Website

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Multi-page luxury interior design website for MADS Creations, Gurgaon, India
- Pages: Home, About, Services, Portfolio, Our Process, Testimonials, Contact
- Hero section with full-screen luxury interior imagery
- Portfolio/project gallery with filterable grid
- Step-by-step design process section (numbered stages)
- "Why Choose Us" section with brand differentiators
- Client testimonials section with quotes
- Consultation/contact form
- Sticky navigation with logo
- Footer with brand info and links

### Modify
- N/A

### Remove
- N/A

## Implementation Plan

### Backend
- ContactInquiry: store name, email, phone, message, projectType, timestamp
- Testimonial: store client name, quote, project, rating (seed with sample data)
- Portfolio project: store title, category, location, description (seed with sample data)
- Query endpoints: getTestimonials, getPortfolioProjects
- Mutation: submitContactInquiry

### Frontend
- Single-page app with React Router for 7 pages
- Design: matte black (#0a0a0a) background, white text, gold (#c9a96e) accent
- Typography: serif display font (Playfair Display or similar) for headings, sans for body
- Full-screen hero with parallax overlay and CTA
- Portfolio grid with hover reveals and category filter
- Process timeline with numbered steps
- Testimonials carousel/grid
- Contact form wired to backend submitContactInquiry
- Smooth scroll animations (Framer Motion or CSS transitions)
- Mobile-responsive layout
