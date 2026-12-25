/* =====================================================
   SECURESCAN - PAYLOAD DATABASE
===================================================== */

const PAYLOAD_DATA = {

    sql: [
        {
            name: "Single Quote Test",
            value: "'",
            description: "Checks safe handling of SQL quote characters.",
            severity: "Medium"
        },
        {
            name: "Double Quote Test",
            value: '"',
            description: "Checks handling of double quotes.",
            severity: "Medium"
        },
        {
            name: "SQL Comment Character",
            value: "--",
            description: "Checks handling of SQL comment characters.",
            severity: "Low"
        }
    ],

    xss: [
        {
            name: "HTML Reflection Test",
            value: "<scantest>SECURESCAN_XSS_TEST</scantest>",
            description: "Checks whether HTML-like input is safely encoded.",
            severity: "Medium"
        },
        {
            name: "Attribute Boundary Test",
            value: '" SECURESCAN_TEST="1',
            description: "Checks safe handling of HTML attribute boundaries.",
            severity: "Medium"
        },
        {
            name: "Script Text Marker",
            value: "SECURESCAN_XSS_TEST",
            description: "A harmless marker for checking reflected input.",
            severity: "Low"
        }
    ],

    command: [
        {
            name: "Command Separator Test",
            value: "; SECURESCAN_TEST",
            description: "Reviews safe handling of command separators.",
            severity: "High"
        },
        {
            name: "Pipe Character Test",
            value: "| SECURESCAN_TEST",
            description: "Checks safe handling of pipe characters.",
            severity: "Medium"
        },
        {
            name: "Ampersand Test",
            value: "& SECURESCAN_TEST",
            description: "Checks handling of command separator characters.",
            severity: "Medium"
        }
    ],

    path: [
        {
            name: "Relative Path Test",
            value: "../SECURESCAN_TEST",
            description: "Checks validation of relative path sequences.",
            severity: "High"
        },
        {
            name: "Repeated Traversal Test",
            value: "../../SECURESCAN_TEST",
            description: "Checks handling of repeated parent-directory sequences.",
            severity: "High"
        },
        {
            name: "Encoded Traversal Test",
            value: "%2e%2e%2fSECURESCAN_TEST",
            description: "Checks handling of URL-encoded path sequences.",
            severity: "Medium"
        }
    ],

    input: [
        {
            name: "Long Input Test",
            value: "A".repeat(1000),
            description: "Checks whether input length limits are enforced.",
            severity: "Low"
        },
        {
            name: "Whitespace Test",
            value: "   SECURESCAN_TEST   ",
            description: "Checks whitespace validation and normalization.",
            severity: "Low"
        },
        {
            name: "Special Characters Test",
            value: "!@#$%^&*()_+-=",
            description: "Checks handling of special characters.",
            severity: "Low"
        }
    ]

};