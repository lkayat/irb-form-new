import React, { useRef } from 'react';
import { StepIndicator } from './StepIndicator';
import { useFormData } from '../hooks/useFormData';
import { BasicInfo } from './FormSections/BasicInfo';
import { StudyClassification } from './FormSections/StudyClassification';
import { StudyDetails } from './FormSections/StudyDetails';
import { InclusionExclusion } from './FormSections/InclusionExclusion';
import { DataCollection } from './FormSections/DataCollection';
import { DataSources } from './FormSections/DataSources';
import { ConfidentialitySecurity } from './FormSections/ConfidentialitySecurity';
import { DataSharing } from './FormSections/DataSharing';
import { RegistryRepository } from './FormSections/RegistryRepository';
import { HIPAAWaiver } from './FormSections/HIPAAWaiver';
import { ConsentWaiver } from './FormSections/ConsentWaiver';
import { ConflictOfInterest } from './FormSections/ConflictOfInterest';
import { ReviewDownload } from './FormSections/ReviewDownload';

export const FormWizard: React.FC = () => {
  const {
    formData,
    currentSection,
    setCurrentSection,
    updateField,
    updateNestedField,
    goToNextSection,
    goToPreviousSection,
    canGoNext,
    canGoPrevious,
    saveFormData,
    loadFormData,
  } = useFormData();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLoadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await loadFormData(file);
      e.target.value = '';
    }
  };

  const renderSection = () => {
    const commonProps = {
      formData,
      updateField,
      updateNestedField,
    };

    switch (currentSection) {
      case 'basicInfo':
        return <BasicInfo {...commonProps} />;
      case 'studyClassification':
        return <StudyClassification {...commonProps} />;
      case 'studyDetails':
        return <StudyDetails {...commonProps} />;
      case 'inclusionExclusion':
        return <InclusionExclusion {...commonProps} />;
      case 'dataCollection':
        return <DataCollection {...commonProps} />;
      case 'dataSources':
        return <DataSources {...commonProps} />;
      case 'confidentialitySecurity':
        return <ConfidentialitySecurity {...commonProps} />;
      case 'dataSharing':
        return <DataSharing {...commonProps} />;
      case 'registryRepository':
        return <RegistryRepository {...commonProps} />;
      case 'hipaaWaiver':
        return <HIPAAWaiver {...commonProps} />;
      case 'consentWaiver':
        return <ConsentWaiver {...commonProps} />;
      case 'conflictOfInterest':
        return <ConflictOfInterest {...commonProps} />;
      case 'reviewDownload':
        return <ReviewDownload formData={formData} setCurrentSection={setCurrentSection} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          IRB Protocol Form
        </h1>
        <p className="text-gray-600 mt-2">
          UH Chart Review / Data / Specimens Protocol (HRP-503UHDATA)
        </p>
        <div className="flex justify-center gap-4 mt-4">
          <button onClick={saveFormData} className="btn-secondary text-sm">
            Save Progress
          </button>
          <button onClick={handleLoadClick} className="btn-secondary text-sm">
            Load Progress
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".json"
            className="hidden"
          />
        </div>
      </header>

      <StepIndicator
        currentSection={currentSection}
        onSectionClick={setCurrentSection}
      />

      <div className="form-section">
        {renderSection()}
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={goToPreviousSection}
          disabled={!canGoPrevious}
          className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          &larr; Previous
        </button>

        {canGoNext ? (
          <button onClick={goToNextSection} className="btn-primary">
            Next &rarr;
          </button>
        ) : (
          <div /> // Empty div for spacing
        )}
      </div>
    </div>
  );
};
