# Image Plagiarism Detection System - Application Plan

## Core Features
- **Modern UI/UX**: Clean, interactive interface for image plagiarism detection.
- **Drag-and-Drop Uploader**: Easy image upload with instant preview.
- **Simulated Analysis**:
    - Processing logs in console.
    - Loading animation (3-5 seconds).
    - Rule-based scoring (filename analysis).
- **Result Dashboard**:
    - Plagiarism score percentage.
    - Status alerts (Low/Possible similarity).
    - Matched images grid (simulated).

## Technical Implementation
- **Frontend**: React (TS) + Tailwind CSS v4.
- **Icons**: Lucide React.
- **Mock Data**: Simulated database of images stored in `public/static/database`.
- **Logic**: Rule-based filename checking in a service layer.

## Implementation Roadmap
1. [ ] Setup folder structure and placeholder images.
2. [ ] Create service layer for plagiarism logic.
3. [ ] Implement Uploader component with drag-and-drop.
4. [ ] Implement Analysis loading state with logs.
5. [ ] Implement Results display (Score + Matched images).
6. [ ] Final UI/UX polish and build.
