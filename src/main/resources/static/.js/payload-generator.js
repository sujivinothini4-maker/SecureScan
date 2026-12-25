/* =====================================================
   SECURESCAN - PAYLOAD GENERATOR
===================================================== */

function showPayloadGenerator() {

    setPage(
        "Payload Generator",
        "Generate security testing payloads for authorized applications.",
        `
        <section class="page-panel" id="payload-generator">

            <style>
                #payload-generator {
                    color: var(--text);
                }

                #payload-generator .payload-card {
                    background: white;
                    border: 1px solid var(--border);
                    border-radius: 12px;
                    padding: 18px;
                    margin-top: 15px;
                }

                #payload-generator select {
                    width: 100%;
                    padding: 12px;
                    border: 1px solid var(--border);
                    border-radius: 8px;
                    margin: 10px 0 15px;
                }

                #payload-generator button {
                    background: var(--primary);
                    color: white;
                    border: none;
                    padding: 10px 16px;
                    border-radius: 7px;
                    cursor: pointer;
                    margin-top: 10px;
                }

                #payload-generator .payload-code {
                    background: #172033;
                    color: #8df5b5;
                    padding: 13px;
                    border-radius: 7px;
                    overflow-wrap: anywhere;
                    font-family: monospace;
                    margin-top: 10px;
                }

                #payload-generator h3 {
                    color: #172b4d;
                }
            </style>

            <div class="payload-card">

                <h2>🧪 Security Payload Generator</h2>

                <p>
                    Generate safe test strings for authorized
                    application security testing.
                </p>

                <label for="payloadCategory">
                    <strong>Vulnerability Category</strong>
                </label>

                <select id="payloadCategory">
                    <option value="sql">SQL Injection</option>
                    <option value="xss">Cross-Site Scripting (XSS)</option>
                    <option value="command">Command Injection</option>
                    <option value="path">Path Traversal</option>
                    <option value="input">Input Validation</option>
                </select>

                <button id="generatePayloadBtn">
                    Generate Payloads
                </button>

            </div>

            <div id="payloadResults"></div>

            <div class="payload-card">
                <h3>⚠️ Testing Guidelines</h3>
                <p>
                    Use these test strings only on applications
                    you own or have permission to assess.
                </p>
                <p>
                    These are detection probes, not proof of
                    vulnerabilities.
                </p>
            </div>

        </section>
        `
    );

    const generateButton =
        document.getElementById("generatePayloadBtn");

    const categorySelect =
        document.getElementById("payloadCategory");

    const results =
        document.getElementById("payloadResults");

    if (!generateButton || !categorySelect || !results) {
        console.error("Payload Generator elements not found.");
        return;
    }

    if (typeof PAYLOAD_DATA === "undefined") {
        console.error("Payload data file is not loaded.");
        return;
    }

    function displayPayloads() {

        const selectedCategory = categorySelect.value;
        const selectedPayloads = PAYLOAD_DATA[selectedCategory];

        results.innerHTML = "";

        selectedPayloads.forEach(function(payload, index) {

            const card = document.createElement("div");
            card.className = "payload-card";

            const heading = document.createElement("h3");
            heading.textContent =
                (index + 1) + ". " + payload.name;

            const description = document.createElement("p");
            description.textContent = payload.description;

            const severity = document.createElement("p");
            severity.textContent =
                "Testing priority: " + payload.severity;

            const code = document.createElement("div");
            code.className = "payload-code";
            code.textContent = payload.value;

            const copyButton = document.createElement("button");
            copyButton.textContent = "Copy Payload";

            copyButton.addEventListener("click", function() {

                if (navigator.clipboard &&
                    navigator.clipboard.writeText) {

                    navigator.clipboard.writeText(payload.value)
                        .then(function() {
                            copyButton.textContent = "Copied!";
                        })
                        .catch(function() {
                            copyButton.textContent = "Copy failed";
                        });

                } else {
                    copyButton.textContent =
                        "Clipboard unavailable";
                }

            });

            card.appendChild(heading);
            card.appendChild(description);
            card.appendChild(severity);
            card.appendChild(code);
            card.appendChild(copyButton);

            results.appendChild(card);

        });
    }

    generateButton.addEventListener("click", displayPayloads);

    categorySelect.addEventListener("change", displayPayloads);

    displayPayloads();
}