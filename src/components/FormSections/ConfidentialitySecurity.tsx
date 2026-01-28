import React from 'react';
import { IRBFormData } from '../../types/form';
import { TextInput, TextArea, Checkbox, RadioGroup } from '../ui';

interface ConfidentialitySecurityProps {
  formData: IRBFormData;
  updateField: <K extends keyof IRBFormData>(field: K, value: IRBFormData[K]) => void;
  updateNestedField: <K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => void;
}

export const ConfidentialitySecurity: React.FC<ConfidentialitySecurityProps> = ({
  formData,
  updateField,
}) => {
  const hasMultipleStorage = [
    formData.storageREDCap,
    formData.storageSecureNetwork,
    formData.storageEncryptedDevice,
    formData.storageSRE,
    formData.storageOnCore,
    formData.storagePACS,
    formData.storageOther,
  ].filter(Boolean).length > 1;

  return (
    <div>
      <h2 className="form-section-title">Confidentiality and Security of Data and/or Specimens</h2>

      <div className="mb-6">
        <p className="form-label">How will electronic study data be stored?</p>
        <p className="help-text mb-3">
          Please note: REDCap storage is generally required for studies with 500 or more patients/subjects/charts.
        </p>

        <div className="space-y-2">
          <Checkbox
            id="storageREDCap"
            label="UH REDCap"
            checked={formData.storageREDCap}
            onChange={(checked) => updateField('storageREDCap', checked)}
          />
          <Checkbox
            id="storageSecureNetwork"
            label="UH Secure Network Drive"
            checked={formData.storageSecureNetwork}
            onChange={(checked) => updateField('storageSecureNetwork', checked)}
          />
          <div>
            <Checkbox
              id="storageEncryptedDevice"
              label="UH Encrypted Device"
              checked={formData.storageEncryptedDevice}
              onChange={(checked) => updateField('storageEncryptedDevice', checked)}
            />
            {formData.storageEncryptedDevice && (
              <div className="ml-6 mt-2">
                <TextInput
                  id="storageEncryptedDeviceType"
                  label="Please specify (e.g., flashdrive, UH encrypted laptop)"
                  value={formData.storageEncryptedDeviceType}
                  onChange={(value) => updateField('storageEncryptedDeviceType', value)}
                />
              </div>
            )}
          </div>
          <Checkbox
            id="storageSRE"
            label="CWRU Secure Research Environment (SRE)"
            checked={formData.storageSRE}
            onChange={(checked) => updateField('storageSRE', checked)}
          />
          <Checkbox
            id="storageOnCore"
            label="OnCore"
            checked={formData.storageOnCore}
            onChange={(checked) => updateField('storageOnCore', checked)}
          />
          <Checkbox
            id="storagePACS"
            label="PACS or Research PACS (for radiologic imaging only)"
            checked={formData.storagePACS}
            onChange={(checked) => updateField('storagePACS', checked)}
          />
          <div>
            <Checkbox
              id="storageOther"
              label="Other"
              checked={formData.storageOther}
              onChange={(checked) => updateField('storageOther', checked)}
            />
            {formData.storageOther && (
              <div className="ml-6 mt-2">
                <TextInput
                  id="storageOtherExplanation"
                  label="List storage method and provide justification from the Sponsor"
                  value={formData.storageOtherExplanation}
                  onChange={(value) => updateField('storageOtherExplanation', value)}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {hasMultipleStorage && (
        <TextArea
          id="multipleStorageExplanation"
          label="Multiple Storage Locations"
          value={formData.multipleStorageExplanation}
          onChange={(value) => updateField('multipleStorageExplanation', value)}
          rows={3}
          helpText="If you selected multiple data storage locations above, please explain how each location will be used, specifying what location PHI will be stored. As applicable, add relevant URLs for electronic storage systems."
        />
      )}

      <TextInput
        id="specimenStorageLocation"
        label="If this project is obtaining specimens, where will specimens be stored?"
        value={formData.specimenStorageLocation}
        onChange={(value) => updateField('specimenStorageLocation', value)}
        placeholder="Describe the location for specimen storage"
      />

      <RadioGroup
        id="specimenLabeling"
        label="Indicate how the specimens will be labeled:"
        value={formData.specimenLabeling}
        onChange={(value) => updateField('specimenLabeling', value as IRBFormData['specimenLabeling'])}
        options={[
          { value: 'directlyLinked', label: 'Directly linked to individuals', helpText: 'e.g., the data includes names or other identifiable information like email, name, dates, Surgical Pathology number' },
          { value: 'linkedThroughCode', label: 'Linked through a code', helpText: 'e.g., the datasheet includes a code and you have the linking log to the code' },
          { value: 'fullyDeidentified', label: 'Fully de-identified with no link to PHI' },
          { value: 'other', label: 'Other' },
        ]}
      />

      {formData.specimenLabeling === 'other' && (
        <div className="ml-6 mb-4">
          <TextInput
            id="specimenLabelingOther"
            label="Explain"
            value={formData.specimenLabelingOther}
            onChange={(value) => updateField('specimenLabelingOther', value)}
          />
        </div>
      )}

      <div className="mt-4">
        <p className="form-label">If this project is using paper research documents where will they be stored?</p>
        <div className="space-y-2 mt-2">
          <Checkbox
            id="paperDocumentsNA"
            label="N/A - Paper research data and documents will not be used."
            checked={formData.paperDocumentsNA}
            onChange={(checked) => updateField('paperDocumentsNA', checked)}
          />
        </div>
        {!formData.paperDocumentsNA && (
          <div className="mt-2">
            <TextInput
              id="paperDocumentsLocation"
              label="Paper research data and documents will be stored in a double-locked secure environment in the following location:"
              value={formData.paperDocumentsLocation}
              onChange={(value) => updateField('paperDocumentsLocation', value)}
              placeholder="Insert location"
            />
          </div>
        )}
      </div>
    </div>
  );
};
