# IRB Form Filler

An interactive web application to help fill out the UH IRB submission form (HRP-503UHDATA - Chart Review / Data / Specimens Protocol) and generate a completed .docx file ready for submission.

## Features

- Multi-step wizard interface with 13 sections matching the IRB form
- Real-time form validation for required fields
- Preserves exact document formatting - only editable fields are modified
- Downloads a properly filled .docx file ready for IRB submission

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
   ```bash
   cd irb-form-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` folder, ready for deployment to Vercel, Netlify, or any static hosting service.

## Deployment

### Vercel

1. Push to GitHub
2. Connect to Vercel
3. Deploy (auto-detects Vite)

### Netlify

1. Push to GitHub
2. Connect to Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

## Project Structure

```
irb-form-app/
├── public/
│   └── template.docx       # Original IRB template
├── src/
│   ├── components/
│   │   ├── FormWizard.tsx  # Main form container
│   │   ├── StepIndicator.tsx
│   │   ├── FormSections/   # 13 section components
│   │   └── ui/             # Reusable form components
│   ├── lib/
│   │   └── docxGenerator.ts # Document generation logic
│   ├── hooks/
│   │   └── useFormData.ts  # Form state management
│   ├── types/
│   │   └── form.ts         # TypeScript interfaces
│   ├── App.tsx
│   └── main.tsx
└── package.json
```

## How It Works

1. The application guides users through 13 form sections
2. User input is collected and validated
3. When downloading, the app:
   - Loads the original template.docx
   - Uses JSZip to extract the document XML
   - Replaces only the content control values (preserving all formatting)
   - Toggles checkboxes by replacing ☐ with ☒
   - Repackages and downloads the modified document

## Technology Stack

- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- JSZip for document manipulation
- FileSaver.js for downloads
