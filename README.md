# CS465-fullstack

## Architecture

This project utilized Express HTML, JavaScript, and Angular for frontend development. Express HTML and JavaScript frontends supported customer-facing applications. The server-rendered pages used Handlebars templates to display trip listings and site information. Customers viewing static or semi-dynamic information found this method simple and speedy.
In contrast, the administrative application used Angular SPA. The SPA made admin interactions more lively and responsive, allowing dynamic interface adjustments without page reloads. Angular's component-based structure made code reuse, modularity, and maintainability easier. This comparison shows how each frontend was designed for a unique purpose: static rendering for customer efficiency and dynamic interactivity for admin productivity.
MongoDB, a NoSQL database, was utilized for the backend because its flexible, document-oriented structure matches JSON data types. MongoDB can scale to big databases and hold varying trip data without a schema. Through the Mongoose library, MongoDB interacts easily with Node.js and Express for quick data management and model building.

## Functionality

Data is sent between the frontend and backend using JSON, a lightweight data format. JavaScript is a programming language, whereas JSON represents data as key–value pairs. JSON connected Angular and Express in this application. JSON from MongoDB was sent via RESTful API endpoints to dynamically display data on the frontend.
Several code portions were refactored throughout development to increase performance and maintainability. To improve readability, controller functions were modularized into distinct files and superfluous code was aggregated into Angular UI components. Reusable components enhanced quality, decreased mistakes, and simplified updates, improving entire stack workflow efficiency.

## Testing

API testing verified complete endpoint functionality. To ensure data retrieval and alteration, Postman was used to test each endpoint—GET, POST, PUT, and DELETE. Implementing authentication made security testing more complicated. The application secured administrative routes with JWT authentication to prevent unauthorized users from accessing or changing trip data. Testing verified that endpoints refused illegal requests and valid tokens allowed access. Knowing methods, endpoints, and security was essential to maintaining data integrity and confidentiality across the application.

## Reflection

This training improved my full stack web development knowledge and practice. I used MEAN to build and link front- and back-end systems, develop RESTful APIs, and integrate authentication and authorization. I also learned Express, Angular, and Mongoose. The ability to design and manage scalable, secure, and efficient apps makes me a more marketable web developer, which helps me achieve my career goals. This project helped me master client-side and server-side development and contemporary web development best practices.
