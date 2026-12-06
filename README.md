# City University of Pasay website redesign (HCI project)

A UI/UX redesign prototype of the [City University of Pasay website](https://sites.google.com/cup.edu.ph/city-university-of-pasay/home).
It's a student project and not the official site. The content is the current site's content in
full, in clearer words, with nothing invented. It is frontend only: no backend, and forms send
nothing.

- **[FAULTS.md](FAULTS.md):** the 30 UI/UX faults found on the current site, each mapped to a
  Nielsen heuristic or a WCAG criterion, with how we fixed it and before/after screenshots.
- **[DESIGN.md](DESIGN.md):** the design system ("Route Board": CUP's green and gold, turned into
  destination signboards).
- **[PRODUCT.md](PRODUCT.md):** who the site is for, and the content rules.
- **[AGENTS.md](AGENTS.md):** how to maintain the site.

## Run it

Needs Node 22 or later.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

The build ends with a list of facts still needed from the university (the launch guard).

Built with [Astro](https://astro.build).
