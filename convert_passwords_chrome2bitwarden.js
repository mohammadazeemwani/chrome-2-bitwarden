const fs = require('fs');

// Configuration
const inputFile = 'chrome_passwords.csv';
const outputFile = 'converted_for_pearpass.csv';

function convertChromeToBitwarden() {
    try {
        const data = fs.readFileSync(inputFile, 'utf8');
        const lines = data.split('\n');
        if (lines.length === 0) return;

        // Bitwarden Header Template
        const bwHeader = "folder,favorite,type,name,notes,fields,reprompt,login_uri,login_username,login_password,login_totp";
        const convertedLines = [bwHeader];

        // Process each line (skipping the Chrome header)
        for (let i = 1; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;

            // Handle potential commas inside quotes
            const parts = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g);
            if (!parts || parts.length < 4) continue;

            // Chrome format: name, url, username, password, note
            const name = parts[0] || "";
            const uri = parts[1] || "";
            const user = parts[2] || "";
            const pass = parts[3] || "";
            const note = parts[4] || "";

            // Map to Bitwarden format: folder,favorite,type,name,notes,fields,reprompt,login_uri,login_username,login_password,login_totp
            // Type 'login' is standard for Bitwarden
            const newLine = `,,login,${name},${note},,0,${uri},${user},${pass},`;
            convertedLines.push(newLine);
        }

        fs.writeFileSync(outputFile, convertedLines.join('\n'));
        console.log(`Success! File saved as: ${outputFile}`);
        console.log("Import this file into PearPass using the 'Bitwarden' provider option.");
    } catch (err) {
        console.error("Error:", err.message);
    }
}

convertChromeToBitwarden();

