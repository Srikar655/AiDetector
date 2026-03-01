// Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Global state
let selectedFile = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set up character counters
    const textInput = document.getElementById('text-input');
    const codeInput = document.getElementById('code-input');
    
    if (textInput) {
        textInput.addEventListener('input', () => {
            updateCharCount('text-char-count', textInput.value.length);
        });
    }
    
    if (codeInput) {
        codeInput.addEventListener('input', () => {
            updateCharCount('code-char-count', codeInput.value.length);
        });
    }
});

// Tab Management
function switchTab(tabName) {
    // Hide all tab panels
    const panels = document.querySelectorAll('.tab-panel');
    panels.forEach(panel => panel.classList.remove('active'));
    
    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.tab-button');
    buttons.forEach(button => button.classList.remove('active'));
    
    // Show selected tab panel
    const selectedPanel = document.getElementById(`${tabName}-tab`);
    if (selectedPanel) {
        selectedPanel.classList.add('active');
    }
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    // Clear results when switching tabs
    clearResults(tabName);
}

// Update character count
function updateCharCount(elementId, count) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = count;
    }
}

// Text Detection
async function analyzeText() {
    const input = document.getElementById('text-input');
    const content = input.value.trim();
    const resultsDiv = document.getElementById('text-results');
    
    // Validation
    if (!content) {
        showError('Please enter some text to analyze.', resultsDiv);
        return;
    }
    
    if (content.length < 10) {
        showError('Text is too short. Please enter at least 10 characters.', resultsDiv);
        return;
    }
    
    // Show loading
    showLoading(resultsDiv);
    
    try {
        const response = await fetch(`${API_BASE_URL}/detect/text`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ content })
        });
        
        const result = await response.json();
        
        if (result.success) {
            displayResult(result.data, resultsDiv);
        } else {
            showError(result.error || 'Failed to analyze text.', resultsDiv);
        }
    } catch (error) {
        showError(`Network error: ${error.message}. Make sure the backend server is running.`, resultsDiv);
    }
}

// Code Detection
async function analyzeCode() {
    const input = document.getElementById('code-input');
    const languageSelect = document.getElementById('language-select');
    const content = input.value.trim();
    const language = languageSelect.value;
    const resultsDiv = document.getElementById('code-results');
    
    // Validation
    if (!content) {
        showError('Please enter some code to analyze.', resultsDiv);
        return;
    }
    
    if (content.length < 5) {
        showError('Code is too short. Please enter at least 5 characters.', resultsDiv);
        return;
    }
    
    // Show loading
    showLoading(resultsDiv);
    
    try {
        const response = await fetch(`${API_BASE_URL}/detect/code`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ content, language })
        });
        
        const result = await response.json();
        
        if (result.success) {
            displayResult(result.data, resultsDiv);
        } else {
            showError(result.error || 'Failed to analyze code.', resultsDiv);
        }
    } catch (error) {
        showError(`Network error: ${error.message}. Make sure the backend server is running.`, resultsDiv);
    }
}

// Image Detection
async function analyzeImage() {
    const resultsDiv = document.getElementById('image-results');
    
    if (!selectedFile) {
        showError('Please select an image file first.', resultsDiv);
        return;
    }
    
    // Show loading
    showLoading(resultsDiv);
    
    try {
        const formData = new FormData();
        formData.append('image', selectedFile);
        
        const response = await fetch(`${API_BASE_URL}/detect/image`, {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.success) {
            displayResult(result.data, resultsDiv);
        } else {
            showError(result.error || 'Failed to analyze image.', resultsDiv);
        }
    } catch (error) {
        showError(`Network error: ${error.message}. Make sure the backend server is running.`, resultsDiv);
    }
}

// Display Results
function displayResult(data, container) {
    const isAI = data.is_ai_generated;
    const confidence = Math.round(data.confidence * 100);
    const reasoning = data.reasoning;
    
    // Determine confidence level
    let confidenceClass = 'confidence-low';
    if (confidence >= 60) confidenceClass = 'confidence-medium';
    if (confidence >= 80) confidenceClass = 'confidence-high';
    
    // Determine verdict
    const verdictClass = isAI ? 'verdict-ai' : 'verdict-human';
    const verdictText = isAI ? 'AI-Generated' : 'Human-Created';
    const verdictIcon = isAI ? '🤖' : '👤';
    
    const html = `
        <div class="result-header">
            <div class="result-icon">${verdictIcon}</div>
            <div class="result-verdict">
                <h2 class="${verdictClass}">${verdictText}</h2>
                <p>Detection complete</p>
            </div>
        </div>
        
        <div class="confidence-section">
            <div class="confidence-label">
                <span>Confidence Level</span>
                <span>${confidence}%</span>
            </div>
            <div class="confidence-bar">
                <div class="confidence-fill ${confidenceClass}" style="width: ${confidence}%">
                    ${confidence}%
                </div>
            </div>
        </div>
        
        <div class="reasoning-section">
            <h3>Analysis</h3>
            <p>${reasoning}</p>
        </div>
    `;
    
    container.innerHTML = html;
    container.classList.add('show');
}

// Show Loading State
function showLoading(container) {
    container.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Analyzing content...</p>
        </div>
    `;
    container.classList.add('show');
}

// Show Error
function showError(message, container) {
    container.innerHTML = `
        <div class="error-message">
            <strong>Error</strong>
            ${message}
        </div>
    `;
    container.classList.add('show');
}

// Clear Results
function clearResults(tabName) {
    const resultsDiv = document.getElementById(`${tabName}-results`);
    if (resultsDiv) {
        resultsDiv.classList.remove('show');
        resultsDiv.innerHTML = '';
    }
}

// File Upload Handling
function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        processFile(file);
    }
}

function handleDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const dropZone = document.getElementById('drop-zone');
    dropZone.classList.remove('drag-over');
    
    const file = event.dataTransfer.files[0];
    if (file) {
        processFile(file);
    }
}

function handleDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const dropZone = document.getElementById('drop-zone');
    dropZone.classList.add('drag-over');
}

function handleDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const dropZone = document.getElementById('drop-zone');
    dropZone.classList.remove('drag-over');
}

function processFile(file) {
    // Validate file type
    const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/webp', 'image/bmp'];
    if (!validTypes.includes(file.type)) {
        alert('Invalid file type. Please upload an image file (PNG, JPG, GIF, WEBP, BMP).');
        return;
    }
    
    // Validate file size (5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
        alert('File is too large. Maximum size is 5MB.');
        return;
    }
    
    selectedFile = file;
    
    // Show preview
    const reader = new FileReader();
    reader.onload = (e) => {
        const previewDiv = document.getElementById('image-preview');
        previewDiv.innerHTML = `
            <img src="${e.target.result}" alt="Preview">
            <p class="file-name">${file.name} (${formatFileSize(file.size)})</p>
        `;
        
        // Show analyze button
        const analyzeBtn = document.getElementById('analyze-image-btn');
        analyzeBtn.style.display = 'block';
        
        // Clear previous results
        clearResults('image');
    };
    reader.readAsDataURL(file);
}

function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}
