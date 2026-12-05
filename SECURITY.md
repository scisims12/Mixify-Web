# Security policy

## Supported versions

Security reports are welcome for the current main branch and the currently distributed Mixify Web Player and companion extension builds. No formal support period or response-time guarantee is offered.

## Reporting a vulnerability

Please do not publish credentials, authentication cookies, exploit details or personal information in public issues. Use GitHub private vulnerability reporting if enabled in this repository, or contact the maintainer through [the portfolio contact page](https://portfolio.mixify.co.in/#contact).

Include the affected version, environment, impact and minimal reproduction steps using accounts and systems you are authorised to test. Redact tokens and personal data.

## Development precautions

- Never commit real environment files, private signing keys or account credentials.
- Treat VITE_ variables as public browser configuration.
- Review extension cookie, scripting, host and external messaging permissions before distribution.
- Review dependency audit results and test updates before merging.
- Do not use the compiled development extension as evidence of a completed security audit.

Automated checks supplement, but do not replace, manual security review.
