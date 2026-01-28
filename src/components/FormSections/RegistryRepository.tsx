import React from 'react';
import { IRBFormData } from '../../types/form';
import { TextArea, Checkbox } from '../ui';

interface RegistryRepositoryProps {
  formData: IRBFormData;
  updateField: <K extends keyof IRBFormData>(field: K, value: IRBFormData[K]) => void;
  updateNestedField: <K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => void;
}

export const RegistryRepository: React.FC<RegistryRepositoryProps> = ({
  formData,
  updateField,
}) => {
  return (
    <div>
      <h2 className="form-section-title">Research Registry, Repository, or Database</h2>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
        <p className="text-sm text-yellow-700">
          <strong>Note:</strong> Only complete this section if the purpose of this submission is to establish a Research Registry, Repository, or Database.
        </p>
      </div>

      <TextArea
        id="registryReleaseProcedures"
        label="Describe the procedures to release data or specimens for future projects"
        value={formData.registryReleaseProcedures}
        onChange={(value) => updateField('registryReleaseProcedures', value)}
        rows={6}
        helpText="Include: the process to request a release, approvals required for release, who can obtain data or specimens, and the data to be provided with specimens. Describe the process for managing requests to use the registry, repository or database. How will study teams or others submit requests? How will they communicate what information/samples are needed? Who will approve requests (PI, committee, etc.)?"
      />

      <div className="mt-4">
        <Checkbox
          id="registryAttestation"
          label="I attest that each of the required elements are included in the process for release"
          checked={formData.registryAttestation}
          onChange={(checked) => updateField('registryAttestation', checked)}
        />
        <div className="ml-6 mt-2 text-sm text-gray-600 space-y-1">
          <p>• The study team will consider each request based on scientific merit and ethical considerations.</p>
          <p>• Individuals requesting data/specimens for research purposes will need to provide documentation of appropriate IRB review before data/specimens are released.</p>
          <p>• Any release of data/specimens outside of UH will include verification that an appropriate contract in place, and IS-22 approval has been obtained if necessary.</p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-700 font-medium mb-2">Default Attestations (included in document):</p>
        <ul className="text-sm text-gray-600 space-y-2">
          <li><strong>Sharing of Results with Research Participants:</strong> Results will not be shared with research participants or their doctors</li>
          <li><strong>Risks and Benefits:</strong> Breach of confidentiality is a risk that will be mitigated by the procedures outlined in this protocol. There is no direct benefit to research participants; however, society and investigators may benefit from knowledge gained.</li>
          <li><strong>Privacy Protection:</strong> The data/charts and/or specimens of the subjects will be reviewed in a private room or space and will be protected against viewing by any person not on the study team or not currently caring directly for the subject.</li>
          <li><strong>Monitoring:</strong> The PI or member of the study team will monitor the data monthly for completeness, accuracy, and adherence to the protocol.</li>
        </ul>
      </div>
    </div>
  );
};
