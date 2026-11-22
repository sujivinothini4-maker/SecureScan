\# SecureScan – Web Application Vulnerability Scanner



SecureScan is a web-based security testing application developed using Java Spring Boot, MySQL, and OWASP ZAP. It helps identify common web application vulnerabilities through automated security scanning and provides an interface to review scan results.



\## Features



\- Automated vulnerability scanning using OWASP ZAP.

\- Spider scanning and active security scanning.

\- Vulnerability Management dashboard.

\- Scan History tracking.

\- Attack Analysis.

\- Risk Assessment.

\- Security Reports.

\- PDF report generation.

\- Dashboard with scan statistics.

\- Application Settings and About pages.



\## Technology Stack



\*\*Frontend\*\*

\- HTML

\- CSS

\- JavaScript



\*\*Backend\*\*

\- Java

\- Spring Boot

\- Maven



\*\*Database\*\*

\- MySQL



\*\*Security Testing\*\*

\- OWASP ZAP

\- Docker



\## Project Structure



```text

SecureScan/

├── .mvn/

├── src/

│   ├── main/

│   │   ├── java/

│   │   │   └── com/security/vulnerability\_scanner/

│   │   └── resources/

│   │       ├── application.properties.example

│   │       └── static/

│   │           └── index.html

│   └── test/

├── .gitignore

├── mvnw

├── mvnw.cmd

└── pom.xml

```



\## Prerequisites



\- Java JDK

\- MySQL

\- Docker

\- OWASP ZAP running in a Docker container named `zap`



\## Configuration



1\. Clone this repository.

2\. Create a MySQL database named `securescan\_db`.

3\. Copy `src/main/resources/application.properties.example` to `src/main/resources/application.properties`.

4\. Configure your local MySQL username and password.

5\. Configure your ZAP API key using the appropriate environment variable or local configuration.

6\. Ensure the OWASP ZAP Docker container is running and accessible to the application.



\*\*Note:\*\* The actual `application.properties` file is excluded from Git to protect local credentials.



\## Run the Application



From the project directory, run:



```powershell

.\\mvnw.cmd spring-boot:run

```



Open your browser:



```text

http://localhost:8080

```



\## Security Notice



This project is intended for educational purposes and authorized security testing.



Use only on localhost, intentionally vulnerable test applications, or systems for which you have explicit permission to perform security testing. Do not expose the application or its demonstration vulnerability endpoints to public networks.



\## Author



Developed as a Web Application Security Project.

