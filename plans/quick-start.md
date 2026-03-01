# AI Content Detector - Quick Start Guide

## Prerequisites

Before you begin, ensure you have:

- **Python 3.8+** installed
- **pip** (Python package manager)
- **Google Gemini API Key** (free from Google AI Studio)
- A modern web browser (Chrome, Firefox, Edge, Safari)
- Text editor or IDE (VS Code recommended)

## Getting Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated key (you'll need this later)

**Note**: The free tier includes:
- 60 requests per minute
- 1,500 requests per day
- Sufficient for development and testing

## Installation Steps

### Step 1: Clone or Download Project

If you have the project files:
```bash
cd d:/AiDetector
```

### Step 2: Set Up Backend

1. Navigate to backend directory:
```bash
cd backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Create environment file:
```bash
# Copy the example file
copy .env.example .env
```

4. Edit `.env` file and add your API key:
```
GEMINI_API_KEY=your_actual_api_key_here
FLASK_ENV=development
PORT=5000
```

### Step 3: Start the Backend Server

```bash
python app.py
```

You should see:
```
 * Running on http://127.0.0.1:5000
 * Debug mode: on
```

### Step 4: Open the Frontend

1. Open a new terminal/command prompt
2. Navigate to frontend directory:
```bash
cd d:/AiDetector/frontend
```

3. Open `index.html` in your browser:
   - **Option A**: Double-click `index.html`
   - **Option B**: Use a local server:
     ```bash
     python -m http.server 8000
     ```
     Then visit: `http://localhost:8000`

## Testing the Application

### Test 1: Text Detection

1. Click on the "Text Detection" tab
2. Enter some text (try both AI-generated and human-written)
3. Click "Analyze Text"
4. View the results showing AI/Human verdict and confidence score

**Example AI-generated text to test**:
```
Artificial intelligence has revolutionized numerous industries by providing 
innovative solutions to complex problems. Machine learning algorithms enable 
systems to learn from data and improve their performance over time. This 
technology has applications in healthcare, finance, transportation, and many 
other sectors, demonstrating its versatility and potential for future growth.
```

**Example human-written text to test**:
```
So I was at the store yesterday and totally forgot what I needed lol. Ended 
up buying random stuff and still forgot the milk. Classic me! Anyone else do 
this or am I just hopeless at shopping? 😅
```

### Test 2: Code Detection

1. Click on the "Code Detection" tab
2. Select a programming language
3. Paste some code
4. Click "Analyze Code"
5. View the results

**Example AI-generated code to test**:
```python
def calculate_fibonacci(n):
    """
    Calculate the nth Fibonacci number using dynamic programming.
    
    Args:
        n (int): The position in the Fibonacci sequence
        
    Returns:
        int: The nth Fibonacci number
    """
    if n <= 0:
        return 0
    elif n == 1:
        return 1
    
    # Initialize array to store Fibonacci numbers
    fib = [0] * (n + 1)
    fib[1] = 1
    
    # Calculate Fibonacci numbers iteratively
    for i in range(2, n + 1):
        fib[i] = fib[i - 1] + fib[i - 2]
    
    return fib[n]
```

**Example human-written code to test**:
```python
def fib(n):
    # quick fib calc
    if n < 2:
        return n
    a, b = 0, 1
    for _ in range(n-1):
        a, b = b, a+b
    return b
```

### Test 3: Image Detection

1. Click on the "Image Detection" tab
2. Drag and drop an image or click to upload
3. Click "Analyze Image"
4. View the results

**Where to get test images**:
- **AI-generated**: Visit Midjourney, DALL-E, or Stable Diffusion galleries
- **Real photos**: Use your own photos or stock photo sites

## Troubleshooting

### Backend Won't Start

**Problem**: `ModuleNotFoundError: No module named 'flask'`
**Solution**: Install dependencies:
```bash
pip install -r requirements.txt
```

**Problem**: `Error: GEMINI_API_KEY not found`
**Solution**: Check your `.env` file exists and contains the API key

**Problem**: Port 5000 already in use
**Solution**: Change port in `.env` file or stop other service using port 5000

### Frontend Issues

**Problem**: CORS errors in browser console
**Solution**: 
- Ensure backend is running
- Check flask-cors is installed
- Try using a local server instead of opening HTML directly

**Problem**: "Failed to fetch" errors
**Solution**:
- Verify backend is running on `http://localhost:5000`
- Check browser console for specific error messages
- Ensure no firewall is blocking the connection

### API Issues

**Problem**: "Invalid API key" error
**Solution**:
- Verify API key is correct in `.env` file
- Check API key is active in Google AI Studio
- Ensure no extra spaces in the key

**Problem**: "Rate limit exceeded"
**Solution**:
- Wait a minute before trying again
- Free tier has limits: 60 requests/minute
- Consider upgrading if needed

**Problem**: Slow responses
**Solution**:
- Normal for first request (cold start)
- Subsequent requests should be faster
- Image analysis takes longer than text

## Quick Commands Reference

### Start Backend
```bash
cd backend
python app.py
```

### Start Frontend (with local server)
```bash
cd frontend
python -m http.server 8000
```

### Check Backend Health
Visit in browser: `http://localhost:5000/api/health`

Or use curl:
```bash
curl http://localhost:5000/api/health
```

### Test API with curl

**Text Detection**:
```bash
curl -X POST http://localhost:5000/api/detect/text ^
  -H "Content-Type: application/json" ^
  -d "{\"content\": \"Test text here\"}"
```

**Code Detection**:
```bash
curl -X POST http://localhost:5000/api/detect/code ^
  -H "Content-Type: application/json" ^
  -d "{\"content\": \"print('hello')\", \"language\": \"python\"}"
```

## Project Structure Overview

```
AiDetector/
├── backend/
│   ├── app.py              # Flask server
│   ├── detector.py         # AI detection logic
│   ├── requirements.txt    # Python dependencies
│   ├── .env               # Your API key (create this)
│   └── .env.example       # Template
├── frontend/
│   ├── index.html         # Main page
│   ├── css/
│   │   └── style.css      # Styling
│   └── js/
│       └── app.js         # Frontend logic
└── plans/                 # Documentation
```

## Next Steps

Once everything is working:

1. **Customize the UI**: Edit [`frontend/css/style.css`](frontend/css/style.css) to match your preferences
2. **Adjust Detection**: Modify prompts in [`backend/detector.py`](backend/detector.py) for better accuracy
3. **Add Features**: Implement history, batch processing, or export functionality
4. **Deploy**: Consider deploying to Heroku, Render, or similar platforms

## Common Use Cases

### For Content Creators
- Verify your content doesn't appear AI-generated
- Check competitor content
- Ensure authenticity

### For Educators
- Check student submissions
- Verify assignment originality
- Educational tool for AI literacy

### For Developers
- Test AI-generated code
- Verify code authenticity
- Learn AI detection patterns

### For Researchers
- Analyze AI content patterns
- Study detection accuracy
- Research AI vs human differences

## Performance Tips

1. **Optimize Images**: Compress images before uploading for faster analysis
2. **Batch Similar Content**: Analyze similar content types together
3. **Cache Results**: Consider implementing caching for repeated content
4. **Use Appropriate Models**: Text/code uses gemini-pro, images use gemini-pro-vision

## Security Best Practices

1. **Never commit `.env` file**: Add to `.gitignore`
2. **Rotate API keys**: Regularly update your Gemini API key
3. **Validate inputs**: Always validate user inputs on backend
4. **Use HTTPS**: In production, always use HTTPS
5. **Implement rate limiting**: Prevent abuse in production

## Getting Help

If you encounter issues:

1. Check the console for error messages
2. Review the [`plans/api-reference.md`](plans/api-reference.md) for API details
3. Check [`plans/implementation-guide.md`](plans/implementation-guide.md) for detailed implementation
4. Verify all dependencies are installed
5. Ensure API key is valid and has quota remaining

## What's Next?

After successfully running the application:

- Review [`plans/ai-detector-architecture.md`](plans/ai-detector-architecture.md) for system design
- Check [`plans/workflow-diagrams.md`](plans/workflow-diagrams.md) for visual workflows
- Read [`plans/implementation-guide.md`](plans/implementation-guide.md) for detailed implementation steps
- Explore the API with [`plans/api-reference.md`](plans/api-reference.md)

## Success Checklist

- [ ] Python 3.8+ installed
- [ ] Gemini API key obtained
- [ ] Backend dependencies installed
- [ ] `.env` file created with API key
- [ ] Backend server running on port 5000
- [ ] Frontend accessible in browser
- [ ] Text detection working
- [ ] Code detection working
- [ ] Image detection working
- [ ] No errors in console

Once all items are checked, you're ready to use the AI Content Detector!
