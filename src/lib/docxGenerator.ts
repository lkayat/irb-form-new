import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { IRBFormData } from '../types/form';

// Content control ID mappings (from template analysis)
const SDT_MAPPINGS: Record<string, string> = {
  protocolTitle: '-1671717618',
  piName: '164749168',
  piDepartment: '671226317',
  piPhone: '165519657',
  piEmail: '148413223',
  faName: '424697447',
  faDepartment: '-607818416',
  faPhone: '-48228443',
  faEmail: '1631976031',
  versionNumberOrDate: '1810829527',
};

// Checkbox text mappings - the text that appears after the checkbox
const CHECKBOX_MAPPINGS: Record<string, string> = {
  facultyAdvisorNA: 'N/A',
  investigatorInitiated: 'Investigator initiated',
  industry: 'Industry',
  protocolOriginOther: 'Other -',
  disapprovedYes: 'Yes',
  disapprovedNo: 'No',
  multiSiteYes: 'Yes',
  multiSiteNo: 'No',
  cancerTissueYes: 'Yes',
  cancerTissueNo: 'No',
  studyTypeDataChart: 'Data / Chart Review',
  studyTypeSpecimen: 'Specimen',
  geneticAnalysisYes: 'Yes',
  geneticAnalysisNo: 'No',
  isProspective: 'This study is prospective',
  dateRangeOther: 'Other:',
  dataFromInvestigatorDept: 'Data/charts from the practice of the investigator',
  dataFromOtherDepts: 'Data/charts from other Department',
  dataFromRegistry: 'Data or specimens from a',
  consentAttestation: 'I attest that study participants',
  discardedSpecimens: 'Specimens initially collected for clinical purposes',
  dataSourceOther: 'Other:',
  storageREDCap: 'UH REDCap',
  storageSecureNetwork: 'UH Secure Network Drive',
  storageEncryptedDevice: 'UH Encrypted Device',
  storageSRE: 'CWRU Secure Research Environment',
  storageOnCore: 'OnCore',
  storagePACS: 'PACS or Research PACS',
  storageOther: 'Other:',
  specimenDirectlyLinked: 'Directly linked to individuals',
  specimenLinkedCode: 'Linked through a code',
  specimenDeidentified: 'Fully de-identified',
  specimenLabelingOther: 'Other:',
  paperDocumentsNA: 'N/A',
  dataSharingNotShared: 'Data and/or specimens will not be shared outside of UH',
  dataSharingCwruUh: 'Data will be shared only between CWRU and UH',
  dataSharingSpecimensCwruUh: 'Specimens will be shared only between CWRU and UH',
  dataSharingOutsideUH: 'Data and/or specimens will be shared outside of UH',
  dataTypePHI: 'Protected Health Information',
  dataTypeDeidentified: 'De-identified data',
  dataTypeLimitedDataSet: 'Limited Data Set',
  registryAttestation: 'I attest that each of the',
  hipaaNA: 'N/A',
  hipaaName: 'Name',
  hipaaAddress: 'Address',
  hipaaDates: 'Dates related to an individual',
  hipaaTelephone: 'Telephone number',
  hipaaFax: 'Fax number',
  hipaaEmail: 'Email address',
  hipaaSSN: 'Social security number',
  hipaaMRN: 'Medical record number',
  hipaaHealthPlan: 'Health plan beneficiary',
  hipaaRadiology: 'Radiology Imaging Data',
  hipaaAccount: 'Account number',
  hipaaCertificate: 'Certificate/license number',
  hipaaVehicle: 'Any vehicle or other device serial',
  hipaaDevice: 'Device identifiers or serial numbers',
  hipaaURL: 'Web URL',
  hipaaIP: 'Internet protocol',
  hipaaFingerVoice: 'Finger or voice prints',
  hipaaPhotographic: 'Photographic images',
  hipaaOther: 'Other:',
  hipaaPrivacy: 'Policies and procedures relating to privacy',
  hipaaLimitedAccess: 'Access to identifiers will be limited',
  hipaaDestroyed: 'Identifiers will be destroyed',
  hipaaNoReuse: 'I attest that protected health information',
  hipaaMinimum: 'The PHI described above is the minimum',
  phiReasonCompletedCare: 'Study relates to completed care only',
  phiReasonSampleSize: 'Sample size is so large',
  phiReasonSubjectsUnavailable: 'Subjects for whom records will be reviewed',
  phiReasonAdditionalRisks: 'A possibility exists',
  phiReasonOther: 'Other:',
  vulnerableMinors: 'Minors',
  vulnerableMinorsWaiver: 'I am requesting waivers of assent',
  vulnerablePrisoners: 'Prisoners',
  vulnerableNone: 'None of the above',
  requestingWaiverOfConsent: 'I am requesting a full waiver of consent',
  coiNo: 'No',
  coiYes: 'Yes -',
};

async function loadTemplate(): Promise<ArrayBuffer> {
  // Load template from public folder
  const response = await fetch('/template.docx');
  if (!response.ok) {
    throw new Error('Failed to load template document');
  }
  return response.arrayBuffer();
}

function replaceTextContent(xml: string, sdtId: string, newValue: string): string {
  // Find the SDT element with the given ID and replace its content
  const sdtPattern = new RegExp(
    `(<w:sdt>\\s*<w:sdtPr>[^]*?<w:id w:val="${sdtId}"/>[^]*?</w:sdtPr>[^]*?<w:sdtContent>)([^]*?)(</w:sdtContent>\\s*</w:sdt>)`,
    'g'
  );

  return xml.replace(sdtPattern, (_match, start, _content, end) => {
    // Preserve the run properties but replace the text
    const runMatch = _content.match(/<w:r[^>]*>([^]*?)<\/w:r>/);
    if (runMatch) {
      // Extract run properties
      const rPrMatch = runMatch[1].match(/<w:rPr>([^]*?)<\/w:rPr>/);
      const rPr = rPrMatch ? `<w:rPr>${rPrMatch[1]}</w:rPr>` : '';

      // Create new content with same formatting
      const newContent = `<w:r>${rPr}<w:t>${escapeXml(newValue)}</w:t></w:r>`;
      return start + newContent + end;
    }

    // Fallback: just wrap in basic run
    return start + `<w:r><w:t>${escapeXml(newValue)}</w:t></w:r>` + end;
  });
}

function toggleCheckbox(xml: string, searchText: string, shouldBeChecked: boolean): string {
  // Find paragraphs containing the checkbox and the search text
  // Checkboxes are represented as ☐ (unchecked) or ☒ (checked) unicode characters

  const unchecked = '\u2610'; // ☐
  const checked = '\u2612'; // ☒

  // Look for the pattern: checkbox followed by the search text
  // This is a simplified approach - we look for the text near a checkbox

  if (!shouldBeChecked) {
    return xml; // If not checked, leave as is (default is unchecked)
  }

  // Find the checkbox that appears before the search text
  // The checkbox is typically in an SDT element followed by the label text
  const escapedSearch = escapeRegExp(searchText);

  // Pattern to find checkbox SDT followed by the label
  // Use non-global replacement to only match the FIRST occurrence
  const pattern = new RegExp(
    `(<w:sdtContent>\\s*<w:r[^>]*>\\s*<w:t>)(${unchecked})(</w:t>\\s*</w:r>\\s*</w:sdtContent>[^]*?${escapedSearch})`
  );

  return xml.replace(pattern, `$1${checked}$3`);
}

// Toggle checkbox with context - finds the checkbox near specific question text first
function toggleCheckboxWithContext(xml: string, contextText: string, checkboxLabel: string, shouldBeChecked: boolean): string {
  if (!shouldBeChecked) {
    return xml;
  }

  const unchecked = '\u2610'; // ☐
  const checked = '\u2612'; // ☒
  const escapedContext = escapeRegExp(contextText);
  const escapedLabel = escapeRegExp(checkboxLabel);

  // Find the context text first, then find the checkbox with the label nearby
  // Look for context followed by checkbox with label within reasonable distance
  const pattern = new RegExp(
    `(${escapedContext}[^]*?)(<w:sdtContent>\\s*<w:r[^>]*>\\s*<w:t>)(${unchecked})(</w:t>\\s*</w:r>\\s*</w:sdtContent>[^]*?${escapedLabel})`
  );

  return xml.replace(pattern, `$1$2${checked}$4`);
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function replacePlaceholderText(xml: string, placeholder: string, newValue: string): string {
  // Replace placeholder text like "Click here to enter text"
  const escapedPlaceholder = escapeRegExp(placeholder);
  const pattern = new RegExp(
    `(<w:t[^>]*>)${escapedPlaceholder}(</w:t>)`,
    'g'
  );
  return xml.replace(pattern, `$1${escapeXml(newValue)}$2`);
}

export async function generateDocument(formData: IRBFormData): Promise<void> {
  try {
    // Load the template
    const templateBuffer = await loadTemplate();
    const zip = await JSZip.loadAsync(templateBuffer);

    // Get document.xml
    const documentXmlFile = zip.file('word/document.xml');
    if (!documentXmlFile) {
      throw new Error('Invalid document template');
    }

    let documentXml = await documentXmlFile.async('string');

    // Replace text content in content controls
    if (formData.protocolTitle) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.protocolTitle, formData.protocolTitle);
      documentXml = replacePlaceholderText(documentXml, 'Include the full protocol title.', formData.protocolTitle);
    }

    if (formData.principalInvestigator.name) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.piName, formData.principalInvestigator.name);
      documentXml = replacePlaceholderText(documentXml, 'Name', formData.principalInvestigator.name);
    }

    if (formData.principalInvestigator.department) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.piDepartment, formData.principalInvestigator.department);
      documentXml = replacePlaceholderText(documentXml, 'Primary Department', formData.principalInvestigator.department);
    }

    if (formData.principalInvestigator.phone) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.piPhone, formData.principalInvestigator.phone);
      documentXml = replacePlaceholderText(documentXml, 'Telephone Number', formData.principalInvestigator.phone);
    }

    if (formData.principalInvestigator.email) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.piEmail, formData.principalInvestigator.email);
      documentXml = replacePlaceholderText(documentXml, 'Email Address', formData.principalInvestigator.email);
    }

    if (formData.versionNumberOrDate) {
      documentXml = replacePlaceholderText(documentXml, 'Include the version number', formData.versionNumberOrDate);
    }

    // Faculty Advisor
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.facultyAdvisorNA, formData.facultyAdvisorNA);

    if (!formData.facultyAdvisorNA && formData.facultyAdvisor.name) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.faName, formData.facultyAdvisor.name);
    }

    // Protocol Origin
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.investigatorInitiated, formData.protocolOrigin === 'investigator');
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.industry, formData.protocolOrigin === 'industry');
    documentXml = toggleCheckbox(documentXml, 'Other -', formData.protocolOrigin === 'other');

    if (formData.protocolOriginOther) {
      documentXml = replacePlaceholderText(documentXml, 'Please specify', formData.protocolOriginOther);
    }

    // Yes/No questions - use context to match specific checkboxes
    // Disapproved by other IRB
    documentXml = toggleCheckboxWithContext(documentXml, 'disapproved', 'Yes', formData.disapprovedByOtherIRB === true);
    documentXml = toggleCheckboxWithContext(documentXml, 'disapproved', 'No', formData.disapprovedByOtherIRB === false);

    // Multi-site study
    documentXml = toggleCheckboxWithContext(documentXml, 'multi-site', 'Yes', formData.multiSiteStudy === true);
    documentXml = toggleCheckboxWithContext(documentXml, 'multi-site', 'No', formData.multiSiteStudy === false);

    // Cancer tissue research
    documentXml = toggleCheckboxWithContext(documentXml, 'cancer', 'Yes', formData.cancerTissueResearch === true);
    documentXml = toggleCheckboxWithContext(documentXml, 'cancer', 'No', formData.cancerTissueResearch === false);

    // Study Type
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.studyTypeDataChart, formData.studyTypeDataChart);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.studyTypeSpecimen, formData.studyTypeSpecimen);

    if (formData.specimenTypes) {
      documentXml = replacePlaceholderText(documentXml, 'Ex. – blood, tissue, corneas, etc.', formData.specimenTypes);
    }

    // Genetic analysis
    documentXml = toggleCheckboxWithContext(documentXml, 'genetic', 'Yes', formData.geneticAnalysis === true);
    documentXml = toggleCheckboxWithContext(documentXml, 'genetic', 'No', formData.geneticAnalysis === false);

    // Study Details
    if (formData.objectives) {
      documentXml = replacePlaceholderText(documentXml, 'Directions: Describe or list the objectives', formData.objectives);
    }

    if (formData.background) {
      documentXml = replacePlaceholderText(documentXml, 'Directions: Concisely review the relevant', formData.background);
    }

    if (formData.references) {
      documentXml = replacePlaceholderText(documentXml, 'List references. Note:', formData.references);
    }

    // Date range
    if (formData.dateRangeFrom) {
      documentXml = replacePlaceholderText(documentXml, 'Click here to enter a date.', formData.dateRangeFrom);
    }

    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.isProspective, formData.isProspective);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dateRangeOther, formData.dateRangeOther);

    // Inclusion criteria - replace placeholder rows with actual criteria
    const inclusionItems = formData.inclusionCriteria.filter(c => c.trim());
    if (inclusionItems.length > 0) {
      // Replace the first placeholder with formatted criteria
      const inclusionText = inclusionItems.map((item, idx) => `${idx + 1}. ${item}`).join('\n');
      documentXml = replacePlaceholderText(documentXml, '1. Age range:', inclusionText);
    }

    // Exclusion criteria
    const exclusionItems = formData.exclusionCriteria.filter(c => c.trim());
    if (exclusionItems.length > 0) {
      const exclusionText = exclusionItems.map((item, idx) => `${idx + 1}. ${item}`).join('\n');
      documentXml = replacePlaceholderText(documentXml, '1. Click or tap here to enter criterion', exclusionText);
    }

    // Data elements
    if (formData.nonIdentifiableDataElements) {
      documentXml = replacePlaceholderText(documentXml, 'Click or tap here to enter text', formData.nonIdentifiableDataElements);
    }

    if (formData.dataAnalysisPlan) {
      documentXml = replacePlaceholderText(documentXml, 'Describe your data analysis plan', formData.dataAnalysisPlan);
    }

    if (formData.numberOfIndividuals) {
      documentXml = replacePlaceholderText(documentXml, 'Click or tap here to enter text.', formData.numberOfIndividuals);
    }

    // Data sources
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataFromInvestigatorDept, formData.dataFromInvestigatorDept);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataFromOtherDepts, formData.dataFromOtherDepts);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataFromRegistry, formData.dataFromRegistry);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.discardedSpecimens, formData.discardedSpecimens);

    // Storage
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.storageREDCap, formData.storageREDCap);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.storageSecureNetwork, formData.storageSecureNetwork);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.storageEncryptedDevice, formData.storageEncryptedDevice);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.storageSRE, formData.storageSRE);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.storageOnCore, formData.storageOnCore);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.storagePACS, formData.storagePACS);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.storageOther, formData.storageOther);

    // Specimen labeling
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.specimenDirectlyLinked, formData.specimenLabeling === 'directlyLinked');
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.specimenLinkedCode, formData.specimenLabeling === 'linkedThroughCode');
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.specimenDeidentified, formData.specimenLabeling === 'fullyDeidentified');

    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.paperDocumentsNA, formData.paperDocumentsNA);

    // Data sharing
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataSharingNotShared, formData.dataSharingDestination === 'notShared');
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataSharingCwruUh, formData.dataSharingDestination === 'cwruUhOnly');
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataSharingOutsideUH, formData.dataSharingDestination === 'outsideUH');

    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataTypePHI, formData.dataTypePHI);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataTypeDeidentified, formData.dataTypeDeidentified);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataTypeLimitedDataSet, formData.dataTypeLimitedDataSet);

    // HIPAA
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaNA, formData.hipaaNA);

    if (!formData.hipaaNA) {
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaName, formData.hipaaIdentifiers.name);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaAddress, formData.hipaaIdentifiers.address);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaDates, formData.hipaaIdentifiers.dates);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaTelephone, formData.hipaaIdentifiers.telephone);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaFax, formData.hipaaIdentifiers.fax);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaEmail, formData.hipaaIdentifiers.email);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaSSN, formData.hipaaIdentifiers.ssn);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaMRN, formData.hipaaIdentifiers.mrn);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaHealthPlan, formData.hipaaIdentifiers.healthPlanNumber);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaRadiology, formData.hipaaIdentifiers.radiologyImaging);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaAccount, formData.hipaaIdentifiers.accountNumber);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaCertificate, formData.hipaaIdentifiers.certificateLicense);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaVehicle, formData.hipaaIdentifiers.vehicleSerial);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaDevice, formData.hipaaIdentifiers.deviceIdentifiers);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaURL, formData.hipaaIdentifiers.webUrl);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaIP, formData.hipaaIdentifiers.ipAddress);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaFingerVoice, formData.hipaaIdentifiers.fingerVoicePrints);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaPhotographic, formData.hipaaIdentifiers.photographicImages);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaOther, formData.hipaaIdentifiers.other);

      // HIPAA Attestations
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaPrivacy, formData.hipaaAttestations.privacyPolicies);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaLimitedAccess, formData.hipaaAttestations.limitedAccess);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaDestroyed, formData.hipaaAttestations.identifiersDestroyed);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaNoReuse, formData.hipaaAttestations.noReuse);
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.hipaaMinimum, formData.hipaaAttestations.minimumNecessary);

      // PHI Access Reason
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.phiReasonCompletedCare, formData.phiAccessReason === 'completedCare');
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.phiReasonSampleSize, formData.phiAccessReason === 'sampleSize');
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.phiReasonSubjectsUnavailable, formData.phiAccessReason === 'subjectsUnavailable');
      documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.phiReasonAdditionalRisks, formData.phiAccessReason === 'additionalRisks');
    }

    // Consent waiver
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.vulnerableMinors, formData.vulnerablePopulationsMinors);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.vulnerableMinorsWaiver, formData.vulnerablePopulationsMinorsWaiver);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.vulnerablePrisoners, formData.vulnerablePopulationsPrisoners);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.vulnerableNone, formData.vulnerablePopulationsNone);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.requestingWaiverOfConsent, formData.requestingWaiverOfConsent);

    // Replace waiver text fields with user modifications
    if (formData.waiverRationale) {
      documentXml = replacePlaceholderText(documentXml, 'The research could not be conducted without access to identifiable information/specimens because multiple elements critical to the research purpose are needed', formData.waiverRationale);
    }

    if (formData.minimalRiskExplanation) {
      documentXml = replacePlaceholderText(documentXml, 'This activity will involve no patient contact and will not impact treatment decisions', formData.minimalRiskExplanation);
    }

    // Conflict of interest
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.coiNo, formData.hasConflictOfInterest === false);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.coiYes, formData.hasConflictOfInterest === true);

    if (formData.conflictOfInterestExplanation) {
      documentXml = replacePlaceholderText(documentXml, 'Please list the individual(s) and explain the financial interest.', formData.conflictOfInterestExplanation);
    }

    // Save the modified document.xml back
    zip.file('word/document.xml', documentXml);

    // Generate the final document
    const content = await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });

    // Download the file
    const fileName = formData.protocolTitle
      ? `IRB_Protocol_${formData.protocolTitle.substring(0, 30).replace(/[^a-zA-Z0-9]/g, '_')}.docx`
      : 'IRB_Protocol_Filled.docx';

    saveAs(content, fileName);
  } catch (error) {
    console.error('Error generating document:', error);
    throw error;
  }
}
