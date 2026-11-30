# Prem Dusara Digital Canvas

MASTER PROMPT — RECREATE REFERENCE WEBSITE

Reference URL: https://premdusara-website.vercel.app/

OBJECTIVE

Analyze the reference website and recreate it as a complete, responsive, fully functional website.

The reference website is the primary source of truth for the design. Your goal is to reproduce its actual visual appearance and user experience as closely as possible.

Do not redesign it, reinterpret it, or replace its layout with a generic portfolio template.

1. FIRST ANALYZE THE REFERENCE WEBSITE

Before writing code:

Visit and inspect the reference URL.

Analyze the homepage and every accessible internal page.

Identify the navigation structure.

Observe typography, font sizes, font weights and spacing.

Identify the color palette and background colors.

Study image sizes, aspect ratios, cropping and placement.

Inspect hover effects, transitions and scrolling behavior.

Observe mobile and desktop layouts.

Identify all buttons, links, menus, interactive elements and animations.

Use the reference website to determine the actual content and structure. Do not assume that the page descriptions or sample content in this prompt are more accurate than the reference.

2. DESIGN REPLICATION

Reproduce the reference design with maximum visual accuracy.

Pay special attention to:

Overall page composition.

Header and navigation positioning.

Hero section dimensions.

Typography and text alignment.

Section spacing.

Image placement and proportions.

Background and foreground contrast.

Content width and margins.

Footer structure.

Responsive behavior.

The website should maintain the same visual identity across all pages.

Do not introduce:

Unnecessary gradients.

Random animations.

Generic card layouts.

Unrelated stock images.

Excessive rounded corners.

Unrequested sections.

New color schemes.

3. WEBSITE STRUCTURE

Recreate every page and section available on the reference website.

Inspect the actual navigation and implement all corresponding routes.

Ensure the following areas are covered wherever present in the reference:

Homepage

Hero section

Featured projects

Selected work

Project details

Photography gallery

About/profile section

Blog/editorial section

Contact section

Footer

Do not omit any visible content or sections.

4. VISUAL ASSETS

Use actual images, videos, thumbnails, logos and other visual assets from the reference website wherever they are publicly accessible and permitted for reuse.

Important:

Do not replace original images with unrelated stock images.

Preserve the original image aspect ratios.

Match the original image positioning and cropping.

Use suitable fallback assets only when original assets cannot be accessed.

Keep assets organized and easy to replace.

If the reference contains video backgrounds or showreels, implement actual video playback rather than using a static image as a substitute.

5. INTERACTIONS AND ANIMATIONS

Reproduce the reference website's interactions.

Implement:

Navigation and menu interactions.

Hover effects.

Image reveal animations.

Smooth scrolling.

Page transitions.

Scroll-triggered animations.

Project navigation.

Gallery image navigation.

Video playback controls.

Interactive buttons.

Mobile menu functionality.

Use Framer Motion where appropriate.

Do not add animations that are absent from the reference unless needed for usability.

6. TECHNICAL STACK

Use:

React

TypeScript

Tailwind CSS

Framer Motion

React Router

Lucide React

Build reusable components and maintain a clean project structure.

Suggested structure:

src/
components/
Header.tsx
Footer.tsx
Navigation.tsx
ProjectCard.tsx
Gallery.tsx
PageTransition.tsx
pages/
Home.tsx
Work.tsx
About.tsx
Gallery.tsx
Blogs.tsx
Contact.tsx
data/
projects.ts
gallery.ts
assets/
App.tsx
main.tsx

Adapt the structure to the actual pages found on the reference website.

7. RESPONSIVE DESIGN

Reproduce the website on:

Desktop (1440px and above)

Laptop (1024px–1439px)

Tablet (768px–1023px)

Mobile (320px–767px)

Ensure:

Typography scales correctly.

Images retain appropriate proportions.

Navigation adapts to smaller screens.

No horizontal overflow.

All interactive elements work with touch.

Spacing matches the reference at each breakpoint.

8. FUNCTIONALITY

Every visible interactive element must work.

Verify:

All navigation links.

All internal routes.

External social links.

Project interactions.

Gallery controls.

Video playback.

Contact links.

Forms, if present.

Mobile navigation.

Browser refresh on internal routes.

Do not create buttons that have no action.

9. PERFORMANCE AND CODE QUALITY

Optimize images and video loading.

Use lazy loading for below-the-fold images.

Avoid unnecessary dependencies.

Maintain reusable components.

Use semantic HTML.

Ensure accessibility.

Prevent console errors.

Keep the implementation production-ready.

10. FINAL VISUAL QUALITY CHECK

After implementation, compare the generated website against the reference URL.

Check each page individually.

Compare:

Header position and height.

Typography and font styles.

Hero image and dimensions.

Section ordering.

Image proportions and alignment.

Margins and spacing.

Background colors.

Hover effects.

Scrolling behavior.

Footer layout.

Mobile responsiveness.

Correct visual differences before considering the task complete.

FINAL INSTRUCTION

The reference website must guide every major design decision.

Prioritize visual fidelity over adding new features.

Do not stop after generating the homepage. Complete the entire accessible website, including all pages, sections, interactions and responsive layouts.

Deliver a polished recreation that looks and behaves as closely as possible to the original reference website.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://prem-dusara-digital-canvas.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d43ea640-7bd0-512e-baa4-ae8006ca3044).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
