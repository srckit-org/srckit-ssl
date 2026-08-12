# srckit-ssl

<p align="center">
  <strong>Inspect SSL/TLS certificates and check HTTPS connectivity.</strong>
</p>

<p align="center">
  <a href="https://ssl.srckit.org">Live Demo</a> ·
  <a href="https://github.com/srckit-org/srckit">SrKit Suite</a> ·
  <a href="https://github.com/srckit-org/srckit-ssl/issues">Report Bug</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/react-19-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/MUI-9-007FFF?style=flat-square&logo=mui&logoColor=white" alt="MUI 9" />
  <img src="https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind 4" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 6" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/github/license/srckit-org/srckit-ssl?style=flat-square" alt="License" />
</p>

---

## Overview

srckit-ssl helps you inspect SSL/TLS certificates and verify HTTPS connectivity for any domain. Check certificate details, validity, and chain information.

## Features

### Certificate Inspector
- **Certificate details** — subject, issuer, validity dates
- **SAN** — Subject Alternative Names
- **Fingerprint** — SHA-256 certificate fingerprint
- **Days remaining** — certificate expiry countdown
- **Source** — data from crt.sh certificate transparency logs

### TLS Checker
- **HTTPS verification** — check if a URL supports HTTPS
- **TLS version** — see negotiated TLS version
- **Connectivity** — verify the server is reachable

## Getting Started

```bash
git clone https://github.com/srckit-org/srckit-ssl.git
cd srckit-ssl
npm install
npm run dev
```

## License

MIT © [srckit-org](https://github.com/srckit-org)
