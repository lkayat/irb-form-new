import { FormWizard } from './components/FormWizard';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <FormWizard />
      <footer className="text-center py-6 text-sm text-gray-500">
        <p>IRB Protocol Form Filler - UH Chart Review / Data / Specimens Protocol (HRP-503UHDATA)</p>
        <p className="mt-1">This tool helps you fill out the IRB submission form and generate a .docx file for submission.</p>
      </footer>
    </div>
  );
}

export default App;
