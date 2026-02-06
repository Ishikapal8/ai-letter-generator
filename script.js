document.getElementById('generateBtn').addEventListener('click', function() {
    // 1. Capture user inputs
    const name = document.getElementById('candidateName').value;
    const role = document.getElementById('jobRole').value;
    const company = document.getElementById('companyName').value;
    const skills = document.getElementById('keySkills').value;

    // Validation
    if (!name || !role || !company) {
        alert("Please fill in the details!");
        return;
    }

    // 2. The Mock AI: Hardcoded template string
    const mockResponse = `Dear Hiring Manager at ${company},

I am writing to express my interest in the ${role} position. With my expertise in ${skills || 'industry-standard technologies'}, I am confident that I can be a great asset to your team.

I look forward to discussing how my background aligns with the goals of ${company}.

Best regards,
${name}`;

    // 3. Display the result
    const outputDiv = document.getElementById('letterOutput');
    const resultSection = document.getElementById('resultSection');

    outputDiv.innerText = mockResponse;
    resultSection.classList.remove('hidden');
});

// 4. Polish: Copy to Clipboard Functionality
document.getElementById('copyBtn').addEventListener('click', function() {
    const text = document.getElementById('letterOutput').innerText;
    const btn = this;

    navigator.clipboard.writeText(text).then(() => {
        const originalText = btn.innerText;
        btn.innerText = "✅ Copied!";
        btn.classList.add('success');

        setTimeout(() => {
            btn.innerText = originalText;
            btn.classList.remove('success');
        }, 2000);
    });
});