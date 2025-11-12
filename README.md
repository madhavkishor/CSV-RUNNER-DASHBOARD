# CSV Runner Dashboard

A Next.js application for uploading and analyzing running CSV data with visualizations and summary metrics.

## Project Overview

This project is a CSV analysis dashboard that allows users to upload CSV files containing running data (date, person, miles run) and view various metrics and visualizations. It meets all the specified requirements including CSV parsing, validation, metrics calculation, and data visualization.

## Assumptions

- CSV files must have exactly 3 columns: `date`, `person`, `miles run` (case insensitive)
- Date format must be YYYY-MM-DD
- Miles must be positive numbers
- Files are expected to have a header row
- Only one file can be uploaded at a time

## Prerequisites

- Node.js 18+ 
- npm or yarn

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment setup:**
   - Copy `.env.example` to `.env` (no environment variables required for basic functionality)

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Run & Verify

1. **Start the application:**
   ```bash
   npm run dev
   ```

2. **Test with sample data:**
   - Use the provided `public/sample.csv` file
   - Drag and drop the file onto the upload area
   - Verify that metrics are displayed correctly
   - Check that charts show weekly progress and person comparison
   - Confirm that raw data is displayed in the table

3. **Test error handling:**
   - Try uploading a file with incorrect headers
   - Test with invalid date formats
   - Upload files with negative miles
   - Verify error messages are clear and helpful

## Features & Limitations

### ✅ What Works
- CSV file upload with drag & drop
- Header validation and data type checking
- Overall and per-person metrics (average, min, max, total)
- Weekly progress visualization
- Person comparison charts
- Error handling for invalid data
- Responsive design

### ⚠️ Known Limitations
- No data persistence (data is lost on page refresh)
- Limited to CSV format
- Basic chart visualizations (could be enhanced with proper charting library)
- No user authentication

### 🔮 Future Improvements
- Add more chart types (line charts, scatter plots)
- Implement data export functionality
- Add user accounts and data persistence
- Support for multiple file formats
- Advanced filtering and date range selection

## Notes on Architecture

### Folder Structure
```
components/     # React components
  ui/           # Reusable shadcn/ui components
lib/           # Utility functions and types
app/           # Next.js app directory
public/        # Static assets
```

### Key Components
- `FileUpload`: Handles CSV file input and parsing
- `MetricsDisplay`: Shows overall and per-person statistics
- `Charts`: Displays data visualizations
- `ErrorDisplay`: Shows validation errors

### State Management
- Uses React hooks for local state management
- Data flows from FileUpload → parent component → display components

### Data Flow
1. User uploads CSV file
2. File is parsed and validated
3. Valid data is processed into metrics
4. Components receive processed data and render accordingly

## Accessibility & UI

### Accessibility Features
- Proper ARIA labels on interactive elements
- Keyboard navigation support
- High contrast color schemes
- Semantic HTML structure
- Focus indicators for interactive elements

### UI/UX Considerations
- Clean, consistent spacing and typography
- Responsive design for mobile and desktop
- Clear visual hierarchy
- Loading states during file processing
- Informative error messages
- Intuitive drag & drop interface
