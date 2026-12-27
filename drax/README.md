# Vepati Teja • DRaX

## Local development

Extract the archive. Open a terminal in the folder containing package.json. Use Node.js 24 with npm.

    npm ci
    npm run dev

Visit http://localhost:3000 and stop the server with Ctrl+C. If using Windows PowerShell with restricted script execution, use npm.cmd in place of npm.

## Editing

- Edit app/content.ts for the biography, availability, contact links, journey, principles and skills. Set learning to true to mark a category as currently learning.
- The projects array and lab entry supply four text-only case studies for List and Story. Edit the summary, status, problem, solution and technologies in app/content.ts. Leave unavailable links empty.
- app/page.tsx contains navigation, sections, case studies and scroll effects. app/Story.tsx handles the scrolling project view. Edit app/styles.css for responsive sizing, typography and color.
- Keep public/Vepati-Teja.pdf updated separately from the page. The portrait is clipped visually in the browser. The original full photo, résumé and contact details become public on deployment. If changing the photo, adjust the Portrait component's SVG clipping path for the new pose.
- public/share.jpg is the social preview. public/mark.svg is the favicon. The bundled font license is under public.

## Deployment

Set person.siteURL in app/content.ts to the full public HTTPS origin, without a trailing slash, to enable canonical and absolute social preview links. Review project descriptions, and résumé before publishing.

    npm run build

The production static site is generated in out. Serve the contents of out at the domain root over HTTPS. To test the production output locally, run npx serve out. For a Git-based static host, use npm ci as the install command, npm run build as the build command and out as the publish directory. No API credentials or database are required.

The separate standalone HTML file is an offline preview. Its content is embedded and will not update when the source changes. Use the Next.js project for publishing.

## Checks

Test menu navigation, reduced motion, Skills filters, Projects List and Story, case studies and Escape, timeline expansion, contact links and résumé download. The hero uses the original photo and scroll transition.


