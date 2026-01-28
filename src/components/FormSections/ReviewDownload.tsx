import React, { useState } from 'react';
import { IRBFormData, FormSection, FORM_SECTIONS } from '../../types/form';
import { generateDocument } from '../../lib/docxGenerator';

interface ReviewDownloadProps {
  formData: IRBFormData;
  setCurrentSection: (section: FormSection) => void;
}

export const ReviewDownload: React.FC<ReviewDownloadProps> = ({
  formData,
  setCurrentSection,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      await generateDocument(formData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while generating the document');
    } finally {
      setIsGenerating(false);
    }
  };

  const renderSummarySection = (title: string, items: { label: string; value: string | boolean | null | undefined }[]) => (
    <div className="mb-6">
      <h4 className="font-medium text-gray-800 mb-2">{title}</h4>
      <div className="bg-gray-50 rounded-lg p-4">
        <dl className="space-y-2">
          {items.map((item, idx) => (
            <div key={idx} className="flex flex-wrap">
              <dt className="text-sm text-gray-500 w-full md:w-1/3">{item.label}:</dt>
              <dd className="text-sm text-gray-900 w-full md:w-2/3">
                {item.value === true ? 'Yes' : item.value === false ? 'No' : item.value === null ? 'Not specified' : item.value || '-'}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );

  return (
    <div>
      <h2 className="form-section-title">Review & Download</h2>

      <div className="mb-6">
        <p className="text-gray-600">
          Please review your responses below. Click on any section title to go back and make changes.
        </p>
      </div>

      {/* Quick Navigation */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm font-medium text-blue-800 mb-2">Quick Navigation:</p>
        <div className="flex flex-wrap gap-2">
          {FORM_SECTIONS.slice(0, -1).map((section) => (
            <button
              key={section.id}
              onClick={() => setCurrentSection(section.id)}
              className="text-xs px-2 py-1 bg-white text-blue-600 rounded hover:bg-blue-100"
            >
              {section.shortTitle}
            </button>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="border border-gray-200 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Form Summary</h3>

        {renderSummarySection('Basic Information', [
          { label: 'Protocol Title', value: formData.protocolTitle },
          { label: 'PI Name', value: formData.principalInvestigator.name },
          { label: 'PI Department', value: formData.principalInvestigator.department },
          { label: 'PI Email', value: formData.principalInvestigator.email },
          { label: 'PI Phone', value: formData.principalInvestigator.phone },
          { label: 'Faculty Advisor', value: formData.facultyAdvisorNA ? 'N/A' : formData.facultyAdvisor.name },
          { label: 'Version/Date', value: formData.versionNumberOrDate },
        ])}

        {renderSummarySection('Study Classification', [
          { label: 'Protocol Origin', value: formData.protocolOrigin || 'Not specified' },
          { label: 'Disapproved by other IRB', value: formData.disapprovedByOtherIRB },
          { label: 'Multi-site Study', value: formData.multiSiteStudy },
          { label: 'Cancer Tissue Research', value: formData.cancerTissueResearch },
          { label: 'Data/Chart Review', value: formData.studyTypeDataChart },
          { label: 'Specimen Analysis', value: formData.studyTypeSpecimen },
          { label: 'Genetic Analysis', value: formData.geneticAnalysis },
        ])}

        {renderSummarySection('Study Details', [
          { label: 'Objectives', value: formData.objectives.substring(0, 100) + (formData.objectives.length > 100 ? '...' : '') },
          { label: 'Background', value: formData.background.substring(0, 100) + (formData.background.length > 100 ? '...' : '') },
        ])}

        {renderSummarySection('Inclusion/Exclusion', [
          { label: 'Date Range', value: formData.isProspective ? 'Prospective (no end date)' : `${formData.dateRangeFrom || 'TBD'} to ${formData.dateRangeTo || 'TBD'}` },
          { label: 'Inclusion Criteria', value: `${formData.inclusionCriteria.filter(c => c.trim()).length} criteria defined` },
          { label: 'Exclusion Criteria', value: `${formData.exclusionCriteria.filter(c => c.trim()).length} criteria defined` },
        ])}

        {renderSummarySection('Data & Security', [
          { label: 'Number of Individuals', value: formData.numberOfIndividuals },
          { label: 'Storage: REDCap', value: formData.storageREDCap },
          { label: 'Storage: Secure Network', value: formData.storageSecureNetwork },
          { label: 'Data Sharing', value: formData.dataSharingDestination || 'Not specified' },
        ])}

        {renderSummarySection('Waivers', [
          { label: 'HIPAA Waiver N/A', value: formData.hipaaNA },
          { label: 'Requesting Consent Waiver', value: formData.requestingWaiverOfConsent },
          { label: 'Vulnerable Populations - None', value: formData.vulnerablePopulationsNone },
        ])}

        {renderSummarySection('Conflict of Interest', [
          { label: 'Has COI', value: formData.hasConflictOfInterest },
        ])}
      </div>

      {/* Download Button */}
      <div className="text-center">
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        <button
          onClick={handleDownload}
          disabled={isGenerating}
          className="btn-primary text-lg px-8 py-3"
        >
          {isGenerating ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Generating Document...
            </span>
          ) : (
            'Download Filled Protocol (.docx)'
          )}
        </button>

        <p className="text-sm text-gray-500 mt-4">
          The document will be downloaded to your computer with all your responses filled in.
        </p>
      </div>
    </div>
  );
};
