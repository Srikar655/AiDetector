# AI Content Detector - Workflow Diagrams

## System Overview

```mermaid
graph LR
    A[User] -->|Interacts| B[Web Interface]
    B -->|HTTP Requests| C[Flask Backend]
    C -->|API Calls| D[Gemini AI]
    D -->|Analysis Results| C
    C -->|JSON Response| B
    B -->|Display Results| A
    
    style A fill:#e1f5ff
    style B fill:#fff4e1
    style C fill:#e8f5e9
    style D fill:#f3e5f5
```

## Text Detection Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Gemini
    
    User->>Frontend: Enter text content
    User->>Frontend: Click Analyze
    Frontend->>Frontend: Validate input
    Frontend->>Backend: POST /api/detect/text
    Backend->>Backend: Validate request
    Backend->>Gemini: Send text with prompt
    Gemini->>Gemini: Analyze patterns
    Gemini-->>Backend: Return analysis
    Backend->>Backend: Parse response
    Backend-->>Frontend: JSON result
    Frontend->>Frontend: Display results
    Frontend-->>User: Show AI/Human verdict
```

## Code Detection Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Gemini
    
    User->>Frontend: Enter code snippet
    User->>Frontend: Select language
    User->>Frontend: Click Analyze
    Frontend->>Frontend: Validate input
    Frontend->>Backend: POST /api/detect/code
    Backend->>Backend: Validate request
    Backend->>Gemini: Send code with language context
    Gemini->>Gemini: Analyze code patterns
    Gemini-->>Backend: Return analysis
    Backend->>Backend: Parse response
    Backend-->>Frontend: JSON result
    Frontend->>Frontend: Display results
    Frontend-->>User: Show AI/Human verdict
```

## Image Detection Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Gemini
    
    User->>Frontend: Upload/drag image
    Frontend->>Frontend: Preview image
    User->>Frontend: Click Analyze
    Frontend->>Frontend: Validate file
    Frontend->>Backend: POST /api/detect/image
    Backend->>Backend: Validate file type/size
    Backend->>Backend: Process image
    Backend->>Gemini: Send image with prompt
    Gemini->>Gemini: Analyze visual patterns
    Gemini-->>Backend: Return analysis
    Backend->>Backend: Parse response
    Backend->>Backend: Cleanup temp files
    Backend-->>Frontend: JSON result
    Frontend->>Frontend: Display results
    Frontend-->>User: Show AI/Human verdict
```

## Frontend Component Structure

```mermaid
graph TD
    A[index.html] --> B[Header]
    A --> C[Tab Navigation]
    A --> D[Tab Content]
    
    C --> E[Text Tab Button]
    C --> F[Code Tab Button]
    C --> G[Image Tab Button]
    
    D --> H[Text Detection Panel]
    D --> I[Code Detection Panel]
    D --> J[Image Detection Panel]
    
    H --> K[Text Input Area]
    H --> L[Analyze Button]
    H --> M[Results Display]
    
    I --> N[Code Input Area]
    I --> O[Language Selector]
    I --> P[Analyze Button]
    I --> Q[Results Display]
    
    J --> R[File Upload Zone]
    J --> S[Image Preview]
    J --> T[Analyze Button]
    J --> U[Results Display]
    
    style A fill:#4A90E2,color:#fff
    style B fill:#E8F5E9
    style C fill:#FFF4E1
    style D fill:#F3E5F5
```

## Backend Architecture

```mermaid
graph TB
    A[Flask App] --> B[Routes]
    A --> C[Error Handlers]
    A --> D[CORS Config]
    
    B --> E[/api/health]
    B --> F[/api/detect/text]
    B --> G[/api/detect/code]
    B --> H[/api/detect/image]
    
    F --> I[AIDetector Class]
    G --> I
    H --> I
    
    I --> J[detect_text]
    I --> K[detect_code]
    I --> L[detect_image]
    
    J --> M[Gemini Pro]
    K --> M
    L --> N[Gemini Pro Vision]
    
    style A fill:#4A90E2,color:#fff
    style I fill:#E8F5E9
    style M fill:#F3E5F5
    style N fill:#F3E5F5
```

## Detection Logic Flow

```mermaid
flowchart TD
    A[Receive Content] --> B{Content Type?}
    
    B -->|Text| C[Build Text Prompt]
    B -->|Code| D[Build Code Prompt]
    B -->|Image| E[Build Image Prompt]
    
    C --> F[Call Gemini Pro]
    D --> F
    E --> G[Call Gemini Pro Vision]
    
    F --> H[Receive Response]
    G --> H
    
    H --> I{Parse Success?}
    
    I -->|Yes| J[Extract Fields]
    I -->|No| K[Return Error]
    
    J --> L[Validate Confidence]
    L --> M[Format Response]
    M --> N[Return Result]
    
    style A fill:#E1F5FF
    style N fill:#E8F5E9
    style K fill:#FF5252,color:#fff
```

## Error Handling Flow

```mermaid
flowchart TD
    A[API Request] --> B{Valid Input?}
    
    B -->|No| C[Return 400 Error]
    B -->|Yes| D{API Key Valid?}
    
    D -->|No| E[Return 500 Error]
    D -->|Yes| F[Call Gemini API]
    
    F --> G{API Success?}
    
    G -->|No| H{Error Type?}
    G -->|Yes| I[Process Response]
    
    H -->|Rate Limit| J[Return 429 Error]
    H -->|Timeout| K[Return 504 Error]
    H -->|Other| L[Return 500 Error]
    
    I --> M{Parse Success?}
    
    M -->|Yes| N[Return 200 Success]
    M -->|No| O[Return 500 Error]
    
    style N fill:#4CAF50,color:#fff
    style C fill:#FF5252,color:#fff
    style E fill:#FF5252,color:#fff
    style J fill:#FF5252,color:#fff
    style K fill:#FF5252,color:#fff
    style L fill:#FF5252,color:#fff
    style O fill:#FF5252,color:#fff
```

## User Interaction Flow

```mermaid
stateDiagram-v2
    [*] --> Landing
    Landing --> SelectTab
    
    SelectTab --> TextTab
    SelectTab --> CodeTab
    SelectTab --> ImageTab
    
    TextTab --> EnterText
    EnterText --> ClickAnalyze
    
    CodeTab --> EnterCode
    EnterCode --> SelectLanguage
    SelectLanguage --> ClickAnalyze
    
    ImageTab --> UploadImage
    UploadImage --> PreviewImage
    PreviewImage --> ClickAnalyze
    
    ClickAnalyze --> Loading
    Loading --> DisplayResults
    
    DisplayResults --> ViewDetails
    ViewDetails --> SelectTab
    
    DisplayResults --> [*]
```

## Data Flow Architecture

```mermaid
graph LR
    A[User Input] -->|Text/Code/Image| B[Frontend Validation]
    B -->|Valid| C[API Request]
    B -->|Invalid| D[Show Error]
    
    C -->|HTTP POST| E[Backend Validation]
    E -->|Valid| F[Gemini API Call]
    E -->|Invalid| G[400 Response]
    
    F -->|Success| H[Parse Response]
    F -->|Failure| I[500 Response]
    
    H -->|Structured Data| J[Format JSON]
    J -->|200 Response| K[Frontend Processing]
    
    K -->|Display| L[Results UI]
    L -->|User Views| M[Confidence Score]
    L -->|User Views| N[AI/Human Verdict]
    L -->|User Views| O[Reasoning]
    
    style A fill:#E1F5FF
    style L fill:#E8F5E9
    style D fill:#FF5252,color:#fff
    style G fill:#FF5252,color:#fff
    style I fill:#FF5252,color:#fff
```

## File Upload Process

```mermaid
flowchart TD
    A[User Selects File] --> B{File Type Valid?}
    
    B -->|No| C[Show Error: Invalid Type]
    B -->|Yes| D{File Size OK?}
    
    D -->|No| E[Show Error: Too Large]
    D -->|Yes| F[Show Preview]
    
    F --> G[User Clicks Analyze]
    G --> H[Create FormData]
    H --> I[Send to Backend]
    
    I --> J[Backend Receives File]
    J --> K[Save Temporarily]
    K --> L[Process with Gemini]
    
    L --> M[Get Results]
    M --> N[Delete Temp File]
    N --> O[Return Response]
    
    O --> P[Display Results]
    
    style C fill:#FF5252,color:#fff
    style E fill:#FF5252,color:#fff
    style P fill:#4CAF50,color:#fff
```

## Response Processing

```mermaid
flowchart LR
    A[Gemini Response] --> B[Extract JSON]
    
    B --> C{Valid JSON?}
    
    C -->|No| D[Try Parse Text]
    C -->|Yes| E[Extract Fields]
    
    D --> F{Found Data?}
    F -->|No| G[Default Response]
    F -->|Yes| E
    
    E --> H[is_ai_generated]
    E --> I[confidence]
    E --> J[reasoning]
    
    H --> K[Format Response]
    I --> K
    J --> K
    G --> K
    
    K --> L[Return to Frontend]
    
    style G fill:#FFA726
    style L fill:#4CAF50,color:#fff
```

## Confidence Score Visualization

```mermaid
graph LR
    A[Confidence Value] --> B{Range Check}
    
    B -->|0.0-0.3| C[Low - Yellow]
    B -->|0.3-0.6| D[Moderate - Orange]
    B -->|0.6-0.8| E[High - Light Green]
    B -->|0.8-1.0| F[Very High - Green]
    
    C --> G[Display Bar]
    D --> G
    E --> G
    F --> G
    
    G --> H[Show Percentage]
    
    style C fill:#FFF176
    style D fill:#FFB74D
    style E fill:#AED581
    style F fill:#66BB6A,color:#fff
```

## Deployment Workflow

```mermaid
flowchart TD
    A[Development] --> B[Local Testing]
    B --> C{Tests Pass?}
    
    C -->|No| D[Fix Issues]
    D --> B
    
    C -->|Yes| E[Prepare for Deploy]
    E --> F[Set Environment Variables]
    F --> G[Deploy Backend]
    G --> H[Deploy Frontend]
    
    H --> I[Production Testing]
    I --> J{Working?}
    
    J -->|No| K[Rollback]
    K --> D
    
    J -->|Yes| L[Monitor]
    L --> M[Live Application]
    
    style M fill:#4CAF50,color:#fff
    style K fill:#FF5252,color:#fff
```

## Key Workflows Summary

### 1. Text/Code Detection
- User inputs content
- Frontend validates and sends to backend
- Backend calls Gemini Pro with specialized prompt
- Results parsed and returned
- Frontend displays verdict with confidence

### 2. Image Detection
- User uploads image file
- Frontend validates file type and size
- Backend receives and temporarily stores image
- Backend calls Gemini Pro Vision
- Results parsed and returned
- Temporary file cleaned up
- Frontend displays verdict with confidence

### 3. Error Handling
- Input validation at frontend
- Request validation at backend
- API error handling with retries
- User-friendly error messages
- Logging for debugging

### 4. Result Display
- Color-coded verdict (green/red)
- Confidence score with progress bar
- Detailed reasoning explanation
- Option to analyze new content
