# Security policy

## Reporting a vulnerability

Use the private GitHub Security Advisory form at [Report a vulnerability](https://github.com/draarivpatel-ui/hackpad/security/advisories/new). Do not open a public issue, pull request or discussion with exploit details.

Never include a live secret, token, cookie, private key, victim hostname or proprietary payload in a report. Use synthetic values and redacted transcripts.

## Supported versions

| Version | Status |
| --- | --- |
| latest `main` | Supported |

Security fixes are applied to the latest state of the default branch.

## Scope

This policy covers the AarivPad browser workbench, CircuitPython KMK firmware, KiCad PCB files, OpenSCAD enclosure files, bill of materials, downloadable hardware artifacts and simulator behavior.

In scope:

- A cross-site scripting or HTML injection path through simulator state, rendered terminal output, bill of materials content or hardware metadata.
- A download or artifact integrity flaw that serves attacker-controlled firmware, CAD, PCB or Gerber content from this repository.
- A firmware macro, encoder or layer flaw that causes unintended keystrokes beyond the documented keymap when used as designed.
- A path traversal or local file reference flaw in the browser workbench.

Out of scope:

- Physical hardware damage, incorrect fabrication, soldering, wiring or use of modified hardware not produced from this repository.
- Vulnerabilities in CircuitPython, KMK, KiCad, OpenSCAD, browser engines or manufacturer tooling without a specific exploit path through this repository.
- Design preference, ergonomic or manufacturing-cost issues that do not create a security impact.

## Coordinated disclosure

- Acknowledgment: within 3 business days.
- Initial triage: within 14 calendar days.
- Fix or mitigation target: within 90 calendar days for confirmed reports.
- Coordinated public disclosure: up to 90 days by default, adjusted by mutual agreement when exploitation or user risk requires a different date.
