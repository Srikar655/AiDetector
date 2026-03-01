from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import os
from detector import AIDetector
from werkzeug.utils import secure_filename
import tempfile

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Configuration
app.config['MAX_CONTENT_LENGTH'] = 5 * 1024 * 1024  # 5MB max file size
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp'}

# Initialize AI Detector
api_key = os.getenv('GEMINI_API_KEY')
if not api_key:
    raise ValueError("GEMINI_API_KEY not found in environment variables")

detector = AIDetector(api_key)

def allowed_file(filename):
    """Check if file extension is allowed."""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint."""
    return jsonify({
        'status': 'healthy',
        'message': 'AI Detector API is running'
    }), 200

@app.route('/api/detect/text', methods=['POST'])
def detect_text():
    """
    Detect if text content is AI-generated.
    
    Expected JSON body:
    {
        "content": "Text to analyze"
    }
    """
    try:
        data = request.get_json()
        
        if not data or 'content' not in data:
            return jsonify({
                'success': False,
                'error': 'Content is required'
            }), 400
        
        content = data['content'].strip()
        
        if not content:
            return jsonify({
                'success': False,
                'error': 'Content cannot be empty'
            }), 400
        
        if len(content) < 10:
            return jsonify({
                'success': False,
                'error': 'Content is too short (minimum 10 characters)'
            }), 400
        
        # Perform detection
        result = detector.detect_text(content)
        
        return jsonify({
            'success': True,
            'data': result
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Failed to analyze content: {str(e)}'
        }), 500

@app.route('/api/detect/code', methods=['POST'])
def detect_code():
    """
    Detect if code is AI-generated.
    
    Expected JSON body:
    {
        "content": "Code to analyze",
        "language": "python" (optional)
    }
    """
    try:
        data = request.get_json()
        
        if not data or 'content' not in data:
            return jsonify({
                'success': False,
                'error': 'Code content is required'
            }), 400
        
        content = data['content'].strip()
        language = data.get('language', 'unknown')
        
        if not content:
            return jsonify({
                'success': False,
                'error': 'Code content cannot be empty'
            }), 400
        
        if len(content) < 5:
            return jsonify({
                'success': False,
                'error': 'Code is too short (minimum 5 characters)'
            }), 400
        
        # Perform detection
        result = detector.detect_code(content, language)
        
        return jsonify({
            'success': True,
            'data': result
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Failed to analyze code: {str(e)}'
        }), 500

@app.route('/api/detect/image', methods=['POST'])
def detect_image():
    """
    Detect if an image is AI-generated.
    
    Expected form data:
    - image: Image file
    """
    try:
        # Check if image file is present
        if 'image' not in request.files:
            return jsonify({
                'success': False,
                'error': 'No image file provided'
            }), 400
        
        file = request.files['image']
        
        if file.filename == '':
            return jsonify({
                'success': False,
                'error': 'No image file selected'
            }), 400
        
        if not allowed_file(file.filename):
            return jsonify({
                'success': False,
                'error': f'Invalid file type. Allowed types: {", ".join(ALLOWED_EXTENSIONS)}'
            }), 400
        
        # Save file temporarily
        filename = secure_filename(file.filename)
        temp_dir = tempfile.gettempdir()
        temp_path = os.path.join(temp_dir, filename)
        
        try:
            file.save(temp_path)
            
            # Perform detection
            result = detector.detect_image(temp_path)
            
            return jsonify({
                'success': True,
                'data': result
            }), 200
            
        finally:
            # Clean up temporary file
            if os.path.exists(temp_path):
                os.remove(temp_path)
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Failed to analyze image: {str(e)}'
        }), 500

@app.errorhandler(413)
def request_entity_too_large(error):
    """Handle file too large error."""
    return jsonify({
        'success': False,
        'error': 'File size exceeds 5MB limit'
    }), 413

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors."""
    return jsonify({
        'success': False,
        'error': 'Endpoint not found'
    }), 404

@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors."""
    return jsonify({
        'success': False,
        'error': 'Internal server error'
    }), 500

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    debug = os.getenv('FLASK_ENV') == 'development'
    
    print(f"Starting AI Detector API on port {port}...")
    print(f"Debug mode: {debug}")
    print(f"Visit: http://localhost:{port}/api/health")
    
    app.run(host='0.0.0.0', port=port, debug=debug)
