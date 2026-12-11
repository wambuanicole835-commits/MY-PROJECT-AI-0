// =====================================================================
// ⚠️ CONFIGURATION ⚠️
// =====================================================================

// Make sure your Flask app.py is running on port 5000
const BACKEND_URL = 'http://127.0.0.1:5000/analyze'; 

// Make sure this matches what your Python code expects (e.g., request.json['text'])
const PAYLOAD_KEY = 'text'; 

// =====================================================================
// DO NOT CHANGE ANYTHING BELOW THIS LINE
// =====================================================================

document.addEventListener('DOMContentLoaded', () => {
    
    const analyzeBtn = document.getElementById('analyze-btn');
    const emailContent = document.getElementById('email-content');
    const resultBox = document.getElementById('result-box');

    analyzeBtn.addEventListener('click', async () => {
        
        const textToAnalyze = emailContent.value.trim();

        if (!textToAnalyze) {
            alert("Please paste some content to analyze first.");
            return;
        }

        // Update UI to show loading state
        analyzeBtn.innerText = "Analyzing... Please wait.";
        analyzeBtn.disabled = true; 
        resultBox.style.display = "none"; 
        resultBox.style.borderLeftColor = "#4da6ff"; 
        resultBox.style.color = "#a5d6a7"; 

        try {
            const payload = {};
            payload[PAYLOAD_KEY] = textToAnalyze;

            const response = await fetch(BACKEND_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload) 
            });

            if (!response.ok) {
                throw new Error(`Server error: Status ${response.status}`);
            }

            const data = await response.json();

            // Display the results
            resultBox.style.display = "block";
            resultBox.innerText = "Analysis Results:\n\n" + JSON.stringify(data, null, 2);

        } catch (error) {
            // Handle errors
            resultBox.style.display = "block";
            resultBox.style.borderLeftColor = "red";
            resultBox.style.color = "#ff8a80"; 
            
            resultBox.innerText = "Error connecting to backend:\n\n" + error.message + 
            "\n\nPlease check that:\n1. Your Python server (app.py) is running.\n2. CORS is enabled in your app.py.";
            
            console.error("Fetch Error:", error);

        } finally {
            // Reset the button state
            analyzeBtn.innerText = "Analyze Threat";
            analyzeBtn.disabled = false;
        }
    });
});