import React from 'react';
import { IRBFormData } from '../../types/form';
import { TextInput, TextArea, Checkbox, RadioGroup } from '../ui';

interface DataSharingProps {
  formData: IRBFormData;
  updateField: <K extends keyof IRBFormData>(field: K, value: IRBFormData[K]) => void;
  updateNestedField: <K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => void;
}

export const DataSharing: React.FC<DataSharingProps> = ({
  formData,
  updateField,
}) => {
  const isSharing = formData.dataSharingDestination === 'outsideUH';

  return (
    <div>
      <h2 className="form-section-title">Sharing of Data or Specimens</h2>

      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
        <p className="text-sm text-blue-700">
          <strong>Note:</strong> Whenever data and/or specimens is being shared outside of UH, even if de-identified, a contract must be in place with a plan for sharing. If the study is NIH funded, please contact: cwru-dua@case.edu. For all other studies, please contact: UHCRCGrantsContracts@UHhospitals.org. If you are sharing data of ≥500 subjects outside of UH, the IS-22 policy applies.
        </p>
      </div>

      <RadioGroup
        id="dataSharingDestination"
        label="Will data and/or specimens be shared outside of this institution?"
        value={formData.dataSharingDestination}
        onChange={(value) => updateField('dataSharingDestination', value as IRBFormData['dataSharingDestination'])}
        options={[
          { value: 'notShared', label: 'Data and/or specimens will not be shared outside of UH.' },
          { value: 'cwruUhOnly', label: 'Data will be shared only between CWRU and UH.' },
          { value: 'specimensCwruUhOnly', label: 'Specimens will be shared only between CWRU and UH.' },
          { value: 'outsideUH', label: 'Data and/or specimens will be shared outside of UH' },
        ]}
      />

      {isSharing && (
        <div className="mt-4 space-y-4 ml-6">
          <TextInput
            id="dataSharingRecipient"
            label="With whom will you be sharing?"
            value={formData.dataSharingRecipient}
            onChange={(value) => updateField('dataSharingRecipient', value)}
          />

          <TextArea
            id="dataSharingPlan"
            label="Please provide your plan for sharing:"
            value={formData.dataSharingPlan}
            onChange={(value) => updateField('dataSharingPlan', value)}
            rows={4}
            helpText="State what type of data will be shared, how it will be shared, and if there will be any open access to the data and any clarifying information about what data/specimens will be shared."
          />

          <div>
            <p className="form-label">What type of data will be shared?</p>
            <div className="space-y-2 mt-2">
              <Checkbox
                id="dataTypePHI"
                label="Protected Health Information (PHI)"
                checked={formData.dataTypePHI}
                onChange={(checked) => updateField('dataTypePHI', checked)}
                helpText="Please refer to PH-15 - De-Identifying Protected Health Information (PHI) for the list of identifiers that make up PHI."
              />
              <Checkbox
                id="dataTypeDeidentified"
                label="De-identified data"
                checked={formData.dataTypeDeidentified}
                onChange={(checked) => updateField('dataTypeDeidentified', checked)}
                helpText="De-identification of data must meet the standards of PH-15 - De-Identifying Protected Health Information (PHI)."
              />
              <Checkbox
                id="dataTypeLimitedDataSet"
                label="Limited Data Set"
                checked={formData.dataTypeLimitedDataSet}
                onChange={(checked) => updateField('dataTypeLimitedDataSet', checked)}
                helpText="A limited data set means the dataset is stripped of the 16 direct identifiers and may only include dates and limited address information (such as city, state and zip code)."
              />
            </div>
          </div>
        </div>
      )}

      <div className="mt-6">
        <TextArea
          id="dataRetentionExplanation"
          label="Data Retention"
          value={formData.dataRetentionExplanation}
          onChange={(value) => updateField('dataRetentionExplanation', value)}
          rows={3}
          helpText="If you plan to retain data beyond the minimum necessary timeline, explain below. Refer to Record Retention table available in Chapter 6 of the UH HRPP Investigator Manual for information regarding retention requirements after study completion."
        />
      </div>
    </div>
  );
};
