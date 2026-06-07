JESIM / TSSIM static website package

Files
- index.html: Home page with features, guide, downloads, and language switcher
- run.html: JESIM execution screen with language switcher
- assets/style.css: Shared styling
- assets/i18n.js: Korean / English / Japanese text switching
- app/jesim-7.4.0.html: JESIM HTML runtime
- downloads/TSSIM_Windows_package.zip: TSSIM Windows package
- downloads/TSSIM_v152_latest_source.zip: latest source package
- downloads/JESIM_7.4.0_standalone_html.zip: original JESIM standalone HTML package

Deployment
Upload the entire jesim_tssim_website folder to a static web host such as GitHub Pages, Netlify, Vercel, or any normal web server.

Language switching
The language switcher supports Korean, English, and Japanese. The selected language is saved in localStorage and is also passed between index.html and run.html using the lang query parameter.

Note
The JESIM HTML runs in the browser. The TSSIM Windows program is provided as a download and must be run locally on Windows.
