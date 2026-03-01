# AI Content Detector - API Reference

## Base URL
```
http://localhost:5000/api
```

## Authentication
The Gemini API key is stored server-side in environment variables. No client-side authentication required.

## Endpoints

### 1. Health Check

Check if the API is running.

**Endpoint**: `GET /api/health`

**Response**:
```json
{
  "status": "healthy",
  "message": "AI Detector API is running"
}
```

---

### 2. Detect Text Content

Analyze text content to determine if it's AI-generated.

**Endpoint**: `POST /api/detect/text`

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "content": "Your text content here..."
}
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "is_ai_generated": true,
    "confidence": 0.85,
    "reasoning": "The text exhibits several characteristics common in AI-generated content: consistent formal tone, perfect grammar throughout, lack of personal anecdotes, and uniform sentence structure.",
    "content_type": "text"
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "error": "Content is required"
}
```

**Error Response** (500 Internal Server Error):
```json
{
  "success": false,
  "error": "Failed to analyze content: API error message"
}
```

---

### 3. Detect Code Content

Analyze code snippets to determine if they're AI-generated.

**Endpoint**: `POST /api/detect/code`

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "content": "def hello_world():\n    print('Hello, World!')",
  "language": "python"
}
```

**Parameters**:
- `content` (required): The code snippet to analyze
- `language` (optional): Programming language (e.g., "python", "javascript", "java"). Defaults to "unknown"

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "is_ai_generated": false,
    "confidence": 0.72,
    "reasoning": "The code shows human characteristics: simple structure, basic implementation, lacks the verbose comments typical of AI-generated code.",
    "content_type": "code",
    "language": "python"
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "error": "Code content is required"
}
```

---

### 4. Detect Image Content

Analyze images to determine if they're AI-generated.

**Endpoint**: `POST /api/detect/image`

**Request Headers**:
```
Content-Type: multipart/form-data
```

**Request Body**:
- `image` (file): Image file to analyze (JPG, PNG, WEBP)
- Maximum file size: 5MB

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "is_ai_generated": true,
    "confidence": 0.91,
    "reasoning": "The image shows several AI generation artifacts: unnatural lighting consistency, slight distortions in fine details, and patterns typical of diffusion models.",
    "content_type": "image"
  }
}
```

**Error Response** (400 Bad Request):
```json
{
  "success": false,
  "error": "No image file provided"
}
```

**Error Response** (413 Payload Too Large):
```json
{
  "success": false,
  "error": "File size exceeds 5MB limit"
}
```

---

## Response Fields

### Common Fields

All successful detection responses include:

| Field | Type | Description |
|-------|------|-------------|
| `success` | boolean | Whether the request was successful |
| `data` | object | Detection results (on success) |
| `error` | string | Error message (on failure) |

### Detection Data Fields

| Field | Type | Range | Description |
|-------|------|-------|-------------|
| `is_ai_generated` | boolean | - | Whether content is likely AI-generated |
| `confidence` | float | 0.0 - 1.0 | Confidence level of the detection |
| `reasoning` | string | - | Explanation of the detection result |
| `content_type` | string | text/code/image | Type of content analyzed |
| `language` | string | - | Programming language (code only) |

### Confidence Score Interpretation

| Range | Interpretation |
|-------|----------------|
| 0.0 - 0.3 | Low confidence - uncertain |
| 0.3 - 0.6 | Moderate confidence |
| 0.6 - 0.8 | High confidence |
| 0.8 - 1.0 | Very high confidence |

---

## Error Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | Success |
| 400 | Bad Request - Invalid input |
| 413 | Payload Too Large - File size exceeds limit |
| 500 | Internal Server Error - API or processing error |
| 503 | Service Unavailable - Gemini API unavailable |

---

## Rate Limiting

Currently no rate limiting is implemented. In production, consider:
- Maximum 10 requests per minute per IP
- Maximum 100 requests per hour per IP
- Implement exponential backoff for retries

---

## Example Usage

### JavaScript (Fetch API)

**Text Detection**:
```javascript
async function detectText(text) {
  const response = await fetch('http://localhost:5000/api/detect/text', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ content: text })
  });
  
  const result = await response.json();
  return result;
}
```

**Code Detection**:
```javascript
async function detectCode(code, language) {
  const response = await fetch('http://localhost:5000/api/detect/code', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ 
      content: code,
      language: language 
    })
  });
  
  const result = await response.json();
  return result;
}
```

**Image Detection**:
```javascript
async function detectImage(file) {
  const formData = new FormData();
  formData.append('image', file);
  
  const response = await fetch('http://localhost:5000/api/detect/image', {
    method: 'POST',
    body: formData
  });
  
  const result = await response.json();
  return result;
}
```

### Python (Requests)

**Text Detection**:
```python
import requests

def detect_text(text):
    response = requests.post(
        'http://localhost:5000/api/detect/text',
        json={'content': text}
    )
    return response.json()
```

**Image Detection**:
```python
import requests

def detect_image(image_path):
    with open(image_path, 'rb') as f:
        files = {'image': f}
        response = requests.post(
            'http://localhost:5000/api/detect/image',
            files=files
        )
    return response.json()
```

### cURL

**Text Detection**:
```bash
curl -X POST http://localhost:5000/api/detect/text \
  -H "Content-Type: application/json" \
  -d '{"content": "Your text here..."}'
```

**Image Detection**:
```bash
curl -X POST http://localhost:5000/api/detect/image \
  -F "image=@/path/to/image.jpg"
```

---

## Testing the API

### Using Postman

1. **Text Detection**:
   - Method: POST
   - URL: `http://localhost:5000/api/detect/text`
   - Body: raw JSON
   - Content: `{"content": "Test text here"}`

2. **Code Detection**:
   - Method: POST
   - URL: `http://localhost:5000/api/detect/code`
   - Body: raw JSON
   - Content: `{"content": "print('hello')", "language": "python"}`

3. **Image Detection**:
   - Method: POST
   - URL: `http://localhost:5000/api/detect/image`
   - Body: form-data
   - Key: `image`, Type: File, Value: Select image file

### Using Browser DevTools

Open browser console and run:
```javascript
// Test text detection
fetch('http://localhost:5000/api/detect/text', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({content: 'Test text'})
})
.then(r => r.json())
.then(console.log);
```

---

## Gemini API Models Used

### Text and Code Detection
- **Model**: `gemini-pro`
- **Capabilities**: Text analysis, code understanding
- **Input**: Text strings up to 30,720 tokens

### Image Detection
- **Model**: `gemini-pro-vision`
- **Capabilities**: Image analysis, visual understanding
- **Input**: Images (JPG, PNG, WEBP) + text prompt
- **Max Image Size**: 4MB (we limit to 5MB before processing)

---

## Best Practices

1. **Input Validation**:
   - Always validate content before sending
   - Check file sizes for images
   - Sanitize user inputs

2. **Error Handling**:
   - Implement try-catch blocks
   - Show user-friendly error messages
   - Log errors for debugging

3. **Performance**:
   - Implement loading states
   - Add request timeouts
   - Consider caching results

4. **Security**:
   - Never expose API keys in frontend
   - Validate file types on backend
   - Implement rate limiting in production

5. **User Experience**:
   - Show confidence scores clearly
   - Provide detailed reasoning
   - Allow users to retry failed requests
