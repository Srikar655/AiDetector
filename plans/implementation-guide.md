# AI Content Detector - Implementation Guide

## Phase 1: Project Setup

### Step 1: Create Directory Structure
```
AiDetector/
├── backend/
├── frontend/
│   ├── css/
│   └── js/
└── plans/
```

### Step 2: Backend Setup

#### [`backend/requirements.txt`](backend/requirements.txt)
```
flask==3.0.0
flask-cors==4.0.0
google-generativeai==0.3.2
python-dotenv==1.0.0
Pillow==10.1.0
```

#### [`backend/.env.example`](backend/.env.example)
```
GEMINI_API_KEY=your_gemini_api_key_here
FLASK_ENV=development
PORT=5000
```

## Phase 2: Backend Implementation

### [`backend/app.py`](backend/app.py) - Main Flask Application

**Key Components**:
1. Flask app initialization with CORS
2. Three API endpoints for detection
3. Error handling middleware
4. File upload handling for images

**Endpoints to implement**:
- `POST /api/detect/text` - Text content detection
- `POST /api/detect/code` - Code snippet detection
- `POST /api/detect/image` - Image file detection
- `GET /api/health` - Health check endpoint

**Features**:
- Request validation
- File size limits (5MB max)
- JSON response formatting
- Error handling with appropriate status codes

### [`backend/detector.py`](backend/detector.py) - Gemini Integration

**Class Structure**:
```python
class AIDetector:
    def __init__(self, api_key):
        # Initialize Gemini client
        
    def detect_text(self, content):
        # Analyze text content
        
    def detect_code(self, content, language):
        # Analyze code snippet
        
    def detect_image(self, image_path):
        # Analyze image using vision model
        
    def _parse_response(self, response):
        # Parse Gemini response to JSON
```

**Detection Logic**:
1. Construct appropriate prompt for content type
2. Call Gemini API with prompt
3. Parse response for detection result
4. Extract confidence score and reasoning
5. Return structured JSON response

## Phase 3: Frontend Implementation

### [`frontend/index.html`](frontend/index.html) - Main Interface

**Structure**:
```html
<!DOCTYPE html>
<html>
<head>
    - Meta tags and title
    - Link to CSS
</head>
<body>
    <header>
        - App title and description
    </header>
    
    <main>
        <div class="tabs">
            - Tab buttons for Text/Code/Image
        </div>
        
        <div class="tab-content">
            <!-- Text Detection Tab -->
            <div id="text-tab">
                - Textarea for text input
                - Analyze button
                - Results section
            </div>
            
            <!-- Code Detection Tab -->
            <div id="code-tab">
                - Textarea for code input
                - Language selector
                - Analyze button
                - Results section
            </div>
            
            <!-- Image Detection Tab -->
            <div id="image-tab">
                - File upload area (drag & drop)
                - Image preview
                - Analyze button
                - Results section
            </div>
        </div>
    </main>
    
    <script src="js/app.js"></script>
</body>
</html>
```

### [`frontend/css/style.css`](frontend/css/style.css) - Styling

**Design Elements**:
1. **Color Scheme**:
   - Primary: #4A90E2 (blue)
   - Success: #4CAF50 (green - human content)
   - Warning: #FF5252 (red - AI content)
   - Background: #F5F7FA
   - Text: #333333

2. **Layout**:
   - Centered container (max-width: 1200px)
   - Card-based design with shadows
   - Responsive grid for tabs
   - Mobile-first approach

3. **Components**:
   - Tab navigation with active states
   - Styled textareas with borders
   - Custom file upload area
   - Progress bars for confidence scores
   - Loading spinners
   - Result cards with icons

4. **Animations**:
   - Smooth transitions
   - Fade-in effects for results
   - Hover states for buttons
   - Loading animations

### [`frontend/js/app.js`](frontend/js/app.js) - Frontend Logic

**Key Functions**:

```javascript
// Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Tab Management
function switchTab(tabName) {
    // Show/hide tab content
    // Update active tab styling
}

// Text Detection
async function analyzeText() {
    // Get text input
    // Validate input
    // Show loading state
    // Call API endpoint
    // Display results
}

// Code Detection
async function analyzeCode() {
    // Get code input and language
    // Validate input
    // Show loading state
    // Call API endpoint
    // Display results
}

// Image Detection
async function analyzeImage() {
    // Get uploaded file
    // Validate file type and size
    // Show loading state
    // Create FormData
    // Call API endpoint
    // Display results
}

// Display Results
function displayResult(result, containerId) {
    // Create result HTML
    // Show AI/Human indicator
    // Display confidence bar
    // Show reasoning
    // Apply appropriate styling
}

// File Upload Handling
function handleFileUpload(event) {
    // Handle drag & drop
    // Show file preview
    // Validate file
}

// Error Handling
function showError(message, containerId) {
    // Display user-friendly error
}

// Utility Functions
function showLoading(containerId) { }
function hideLoading(containerId) { }
function validateInput(content, minLength) { }
```

## Phase 4: Gemini API Integration Details

### Text Detection Prompt Template
```
You are an AI content detector. Analyze the following text and determine if it was likely generated by AI (like ChatGPT, Claude, Gemini, etc.) or written by a human.

Consider these factors:
1. Writing style consistency and naturalness
2. Vocabulary usage and complexity
3. Sentence structure patterns
4. Presence of personal experiences or errors
5. Tone and authenticity
6. Common AI writing patterns (overly formal, perfect grammar, lack of contractions)

Text to analyze:
{content}

Provide your analysis in the following JSON format only:
{
  "is_ai_generated": true or false,
  "confidence": 0.0 to 1.0,
  "reasoning": "Brief explanation of your determination"
}
```

### Code Detection Prompt Template
```
You are an AI code detector. Analyze the following code snippet and determine if it was likely generated by AI (like GitHub Copilot, ChatGPT, etc.) or written by a human developer.

Consider these factors:
1. Code structure and organization
2. Comment style and completeness
3. Variable and function naming patterns
4. Error handling approach
5. Code complexity and optimization
6. Common AI code patterns (overly verbose comments, perfect formatting, generic names)

Language: {language}
Code to analyze:
{content}

Provide your analysis in the following JSON format only:
{
  "is_ai_generated": true or false,
  "confidence": 0.0 to 1.0,
  "reasoning": "Brief explanation of your determination"
}
```

### Image Detection Prompt Template
```
You are an AI image detector. Analyze this image and determine if it was likely generated by AI (like Midjourney, DALL-E, Stable Diffusion, etc.) or created by a human (photograph, traditional art, etc.).

Look for these indicators:
1. Visual artifacts common in AI-generated images
2. Unnatural patterns or inconsistencies
3. Anatomical or physical impossibilities
4. Lighting and shadow inconsistencies
5. Texture and detail quality
6. Composition and style patterns

Provide your analysis in the following JSON format only:
{
  "is_ai_generated": true or false,
  "confidence": 0.0 to 1.0,
  "reasoning": "Brief explanation of your determination"
}
```

## Phase 5: Configuration and Environment

### Environment Variables Setup

1. Create [`backend/.env`](backend/.env) from template
2. Add your Gemini API key
3. Configure Flask settings
4. Set CORS allowed origins

### Getting Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with Google account
3. Create new API key
4. Copy key to `.env` file

## Phase 6: Testing Strategy

### Manual Testing Checklist

**Text Detection**:
- [ ] Test with ChatGPT-generated text
- [ ] Test with human-written blog post
- [ ] Test with very short text (edge case)
- [ ] Test with very long text
- [ ] Test with empty input (validation)

**Code Detection**:
- [ ] Test with AI-generated Python code
- [ ] Test with human-written code
- [ ] Test different languages (Python, JavaScript, Java)
- [ ] Test with syntax errors
- [ ] Test with empty input

**Image Detection**:
- [ ] Test with AI-generated image (Midjourney/DALL-E)
- [ ] Test with real photograph
- [ ] Test with different file formats (JPG, PNG)
- [ ] Test with large file (size limit)
- [ ] Test with invalid file type

### Error Scenarios to Test
- Invalid API key
- Network timeout
- API rate limit exceeded
- Malformed requests
- Large file uploads
- Unsupported file types

## Phase 7: Running the Application

### Backend Startup
```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend Access
- Open [`frontend/index.html`](frontend/index.html) in browser
- Or use a local server:
  ```bash
  cd frontend
  python -m http.server 8000
  ```

### Verification Steps
1. Check backend is running on `http://localhost:5000`
2. Test health endpoint: `http://localhost:5000/api/health`
3. Open frontend in browser
4. Test each detection type
5. Verify results display correctly

## Phase 8: Documentation

### README.md Contents
1. Project description
2. Features list
3. Technology stack
4. Installation instructions
5. Configuration guide
6. Usage examples
7. API documentation
8. Screenshots
9. Troubleshooting
10. Future enhancements

## Implementation Order

1. ✅ Create project structure
2. ✅ Set up backend dependencies
3. ✅ Implement Gemini detector class
4. ✅ Create Flask API endpoints
5. ✅ Build HTML structure
6. ✅ Add CSS styling
7. ✅ Implement JavaScript logic
8. ✅ Test text detection
9. ✅ Test code detection
10. ✅ Test image detection
11. ✅ Add error handling
12. ✅ Create documentation
13. ✅ Final testing and refinement

## Key Implementation Notes

### Backend Considerations
- Use `gemini-pro` model for text and code
- Use `gemini-pro-vision` model for images
- Implement proper error handling for API failures
- Add request logging for debugging
- Set reasonable timeout values

### Frontend Considerations
- Implement debouncing for analyze buttons
- Show clear loading states
- Provide helpful error messages
- Make interface intuitive and self-explanatory
- Ensure mobile responsiveness

### Security Best Practices
- Never expose API key in frontend
- Validate all inputs on backend
- Implement file size limits
- Sanitize user inputs
- Use HTTPS in production
- Implement rate limiting

## Troubleshooting Guide

### Common Issues

**Issue**: API key not working
- **Solution**: Verify key is correct in `.env` file, check API quota

**Issue**: CORS errors
- **Solution**: Ensure flask-cors is installed and configured properly

**Issue**: Image upload fails
- **Solution**: Check file size limit, verify file type, ensure proper encoding

**Issue**: Slow response times
- **Solution**: Optimize prompts, implement caching, check network connection

**Issue**: Inaccurate detections
- **Solution**: Refine prompts, adjust confidence thresholds, test with more samples
