# Java Microservices: A Comprehensive Guide

This project is a static website that provides a comprehensive guide to building microservices with Java and Spring. It covers a wide range of topics, from the basics of microservices to advanced patterns like service discovery, configuration management, and resilience.

## Content

The guide is structured into the following sections, each in its own HTML file in the `sections` directory:

*   [Introduction to Microservices](sections/intro.html)
*   [API Gateway](sections/api-gateway.html)
*   [Service Discovery](sections/service-discovery.html)
*   [Configuration Management](sections/config-management.html)
*   [Resilience & Fault Tolerance](sections/resilience.html)
*   [Inter-service Communication](sections/communication.html)
*   [Distributed Tracing](sections/distributed-tracing.html)
*   [Security](sections/security.html)
*   [Containerization & Orchestration](sections/containerization.html)
*   [Testing Strategies](sections/testing.html)

## How to Use

Simply open the `index.html` file in your web browser to view the guide. From there, you can open any section. Each section page has a **Sections** menu in the top bar and previous / next links at the bottom, so you can read the guide in order.

## Hand-drawn Visuals

The icons, card borders and concept diagrams are drawn at page load with [rough.js](https://roughjs.com/), which gives them a sketched, hand-drawn look. Each section page opens with a diagram of its topic (for example the circuit breaker states on the Resilience page, or the test pyramid on the Testing page).

*   [assets/sketch.js](assets/sketch.js) holds all the drawing code: the index card icons (`ICONS`) and the section diagrams (`DIAGRAMS`).
*   [assets/sketch.css](assets/sketch.css) styles the figures and sketchy cards. Labels use the [Caveat](https://fonts.google.com/specimen/Caveat) font.
*   Pages only contain empty placeholders that the script fills in: `<svg data-icon="resilience">` for an icon, `<svg data-diagram="resilience" viewBox="0 0 760 320">` for a diagram.

To add a diagram, write a function under `DIAGRAMS` in `sketch.js` with the page's key, then add a matching `<svg data-diagram="...">` to that page. After editing `sketch.js`, bump the `?v=` number in the script tags so browsers don't keep an old cached copy.

rough.js, Bootstrap and Caveat load from CDNs, so the visuals need an internet connection.

## Technologies Used

*   HTML
*   Bootstrap 5
*   rough.js (hand-drawn icons and diagrams)
*   Java (for the code examples)
*   Spring Framework (for the code examples)

This project was first generated with Gemini; the hand-drawn visuals and section navigation were added with Claude Code.