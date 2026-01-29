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
  objectives: '-166794767',
  background: '1004401267',
  references: '-1042045',
  dataAnalysisPlan: '1471556880',
  dateRangeFrom: '599840213',
  dateRangeTo: '-869378487',
  // Data source text fields
  dataFromOtherDeptsNames: '2112165576',
  dataFromRegistryIRBNumber: '428170014',
  discardedSpecimensExplanation: '1777204741',
  dataSourceOtherExplanation: '578864534',
  // Storage text fields
  storageEncryptedDeviceType: '1653101409',
  storageOtherExplanation: '-1079361104',
  multipleStorageExplanation: '-1540581426',
  specimenStorageLocation: '-918099659',
  // Specimen labeling text field
  specimenLabelingOtherExplanation: '-787119146',
  // Paper documents
  paperDocumentsLocation: '2039845309',
  // Data sharing text fields
  dataSharingRecipient: '-1450317518',
  dataSharingPlan: '-26795554',
  dataRetentionExplanation: '1605149837',
  // HIPAA text fields
  hipaaOtherDescription: '492538627',
  phiNecessityExplanation: '-1499422571',
  phiSharingDetails: '-1741781376',
  phiAccessReasonOther: '1419213655',
};

// Checkbox SDT IDs (for checkboxes with split text that can't be found by label)
const CHECKBOX_SDT_IDS: Record<string, string> = {
  dataFromInvestigatorDept: '-1548594554',
  dataFromOtherDepts: '-1978681702',
  dataFromRegistry: '946280006',
  discardedSpecimens: '207232610',
  dataSourceOther: '-661928258',
  storageREDCap: '-2062081474',
  storageSecureNetwork: '716553821',
  storageEncryptedDevice: '-58485202',
  storageSRE: '-675113913',
  storageOnCore: '145180209',
  storagePACS: '1971477794',
  storageOther: '1912428350',
  specimenDirectlyLinked: '1735038287',
  specimenLinkedCode: '1267044269',
  specimenDeidentified: '923075225',
  specimenLabelingOther: '-1083213152',
  dateRangeOther: '1445278396',
  hipaaOther: '-736393187',
};

// SDT IDs for table content (inclusion/exclusion criteria)
const SDT_TABLE_MAPPINGS: Record<string, string> = {
  inclusionCriteria: '-828834650',
  exclusionCriteria: '167451610',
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
  // Find the SDT element with the given ID
  const idMarker = `w:val="${sdtId}"`;
  const idIndex = xml.indexOf(idMarker);
  if (idIndex === -1) {
    return xml;
  }

  // Find <w:sdtContent> after the ID
  const sdtContentStart = xml.indexOf('<w:sdtContent>', idIndex);
  if (sdtContentStart === -1) {
    return xml;
  }
  const contentStart = sdtContentStart + '<w:sdtContent>'.length;

  // Find </w:sdtContent> to mark the end
  const sdtContentEnd = xml.indexOf('</w:sdtContent>', contentStart);
  if (sdtContentEnd === -1) {
    return xml;
  }

  // Extract existing content to preserve formatting
  const existingContent = xml.substring(contentStart, sdtContentEnd);

  // Check if the existing content has a paragraph structure
  const hasParagraph = existingContent.includes('<w:p');

  // Try to extract paragraph properties
  const pPrMatch = existingContent.match(/<w:pPr>([\s\S]*?)<\/w:pPr>/);
  const pPr = pPrMatch ? `<w:pPr>${pPrMatch[1]}</w:pPr>` : '';

  // Try to extract run properties from existing content
  const rPrMatch = existingContent.match(/<w:rPr>([\s\S]*?)<\/w:rPr>/);
  const rPr = rPrMatch ? `<w:rPr>${rPrMatch[1]}</w:rPr>` : '';

  // Create new content with same formatting
  let newContent: string;
  if (hasParagraph) {
    // Wrap in paragraph for multi-line text areas
    newContent = `<w:p>${pPr}<w:r>${rPr}<w:t>${escapeXml(newValue)}</w:t></w:r></w:p>`;
  } else {
    // Simple run for inline fields
    newContent = `<w:r>${rPr}<w:t>${escapeXml(newValue)}</w:t></w:r>`;
  }

  // Replace the content
  return xml.substring(0, contentStart) + newContent + xml.substring(sdtContentEnd);
}

function toggleCheckbox(xml: string, searchText: string, shouldBeChecked: boolean): string {
  if (!shouldBeChecked) {
    return xml;
  }

  const unchecked = '\u2610'; // ☐
  const checked = '\u2612'; // ☒

  // Find the label text in the document
  const labelIndex = xml.indexOf(searchText);
  if (labelIndex === -1) {
    return xml;
  }

  // Look backwards for the checkbox SDT (within 2000 chars should be enough)
  const searchStart = Math.max(0, labelIndex - 2000);
  const searchRegion = xml.substring(searchStart, labelIndex);

  // Find the last checkbox in this region
  const checkboxMatches = [...searchRegion.matchAll(/<w14:checked w14:val="0"\/>/g)];
  if (checkboxMatches.length === 0) {
    return xml;
  }

  // Get the last match (closest to the label)
  const lastMatch = checkboxMatches[checkboxMatches.length - 1];
  const absolutePos = searchStart + lastMatch.index!;

  // Replace the w14:checked value
  xml = xml.substring(0, absolutePos) +
    '<w14:checked w14:val="1"/>' +
    xml.substring(absolutePos + '<w14:checked w14:val="0"/>'.length);

  // Now find and replace the visual character (☐ → ☒) in the same checkbox SDT
  // Look for the unchecked character between the checkbox and the label
  const visualSearchStart = absolutePos;
  const visualSearchEnd = labelIndex;
  const visualRegion = xml.substring(visualSearchStart, visualSearchEnd);

  const uncheckedIndex = visualRegion.indexOf(unchecked);
  if (uncheckedIndex !== -1) {
    const absoluteUncheckedPos = visualSearchStart + uncheckedIndex;
    xml = xml.substring(0, absoluteUncheckedPos) +
      checked +
      xml.substring(absoluteUncheckedPos + 1);
  }

  return xml;
}

// Toggle checkbox with context - finds the checkbox near specific question text first
function toggleCheckboxWithContext(xml: string, contextText: string, checkboxLabel: string, shouldBeChecked: boolean): string {
  if (!shouldBeChecked) {
    return xml;
  }

  const unchecked = '\u2610'; // ☐
  const checked = '\u2612'; // ☒

  // Find the context text first (case-insensitive)
  const contextLower = contextText.toLowerCase();
  const xmlLower = xml.toLowerCase();
  const contextIndex = xmlLower.indexOf(contextLower);
  if (contextIndex === -1) {
    return xml;
  }

  // Search for the label after the context (within 5000 chars)
  const searchStart = contextIndex;
  const searchEnd = Math.min(xml.length, contextIndex + 5000);
  const searchRegion = xml.substring(searchStart, searchEnd);
  const searchRegionLower = searchRegion.toLowerCase();

  // Find the label in this region
  const labelIndex = searchRegionLower.indexOf(checkboxLabel.toLowerCase());
  if (labelIndex === -1) {
    return xml;
  }

  const absoluteLabelIndex = searchStart + labelIndex;

  // Look for the checkbox between context and label
  const checkboxRegion = xml.substring(contextIndex, absoluteLabelIndex);
  const checkboxMatches = [...checkboxRegion.matchAll(/<w14:checked w14:val="0"\/>/g)];
  if (checkboxMatches.length === 0) {
    return xml;
  }

  // Get the last match (closest to the label)
  const lastMatch = checkboxMatches[checkboxMatches.length - 1];
  const absoluteCheckboxPos = contextIndex + lastMatch.index!;

  // Replace the w14:checked value
  xml = xml.substring(0, absoluteCheckboxPos) +
    '<w14:checked w14:val="1"/>' +
    xml.substring(absoluteCheckboxPos + '<w14:checked w14:val="0"/>'.length);

  // Find and replace the visual character between checkbox and label
  const visualSearchStart = absoluteCheckboxPos;
  const visualSearchEnd = absoluteLabelIndex;
  const visualRegion = xml.substring(visualSearchStart, visualSearchEnd);

  const uncheckedIndex = visualRegion.indexOf(unchecked);
  if (uncheckedIndex !== -1) {
    const absoluteUncheckedPos = visualSearchStart + uncheckedIndex;
    xml = xml.substring(0, absoluteUncheckedPos) +
      checked +
      xml.substring(absoluteUncheckedPos + 1);
  }

  return xml;
}

// Toggle checkbox by SDT ID - more reliable for checkboxes with split text
function toggleCheckboxById(xml: string, sdtId: string, shouldBeChecked: boolean): string {
  if (!shouldBeChecked) {
    return xml;
  }

  const unchecked = '\u2610'; // ☐
  const checked = '\u2612'; // ☒

  // Find the SDT with this ID
  const idMarker = `w:val="${sdtId}"`;
  const idIndex = xml.indexOf(idMarker);
  if (idIndex === -1) {
    return xml;
  }

  // Find the checkbox state within this SDT (search forward up to 500 chars)
  const searchRegion = xml.substring(idIndex, idIndex + 500);
  const checkboxMatch = searchRegion.match(/<w14:checked w14:val="0"\/>/);
  if (!checkboxMatch || checkboxMatch.index === undefined) {
    return xml;
  }

  const absoluteCheckboxPos = idIndex + checkboxMatch.index;

  // Replace the w14:checked value
  xml = xml.substring(0, absoluteCheckboxPos) +
    '<w14:checked w14:val="1"/>' +
    xml.substring(absoluteCheckboxPos + '<w14:checked w14:val="0"/>'.length);

  // Find and replace the visual character (within the SDT content)
  const visualSearchStart = absoluteCheckboxPos;
  const visualSearchEnd = Math.min(xml.length, absoluteCheckboxPos + 500);
  const visualRegion = xml.substring(visualSearchStart, visualSearchEnd);

  const uncheckedIndex = visualRegion.indexOf(unchecked);
  if (uncheckedIndex !== -1) {
    const absoluteUncheckedPos = visualSearchStart + uncheckedIndex;
    xml = xml.substring(0, absoluteUncheckedPos) +
      checked +
      xml.substring(absoluteUncheckedPos + 1);
  }

  return xml;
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

function replaceTableSdtContent(xml: string, sdtId: string, items: string[]): string {
  if (items.length === 0) return xml;

  // Build paragraph elements for each item with proper Word XML formatting
  const paragraphs = items.map((item, idx) =>
    `<w:p><w:pPr><w:pStyle w:val="NoSpacing"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr><w:t>${idx + 1}. ${escapeXml(item)}</w:t></w:r></w:p>`
  ).join('');

  // Find the SDT with this ID
  const idMarker = `w:val="${sdtId}"`;
  const idIndex = xml.indexOf(idMarker);
  if (idIndex === -1) {
    return xml;
  }

  // Find the containing <w:sdt> by searching backwards
  const sdtStart = xml.lastIndexOf('<w:sdt>', idIndex);
  if (sdtStart === -1) {
    return xml;
  }

  // Find <w:sdtContent> after the ID
  const sdtContentStart = xml.indexOf('<w:sdtContent>', idIndex);
  if (sdtContentStart === -1) {
    return xml;
  }

  // Find </w:tcPr> which marks the end of table cell properties
  const tcPrEnd = xml.indexOf('</w:tcPr>', sdtContentStart);
  if (tcPrEnd === -1) {
    return xml;
  }
  const contentStart = tcPrEnd + '</w:tcPr>'.length;

  // Find </w:tc> which marks the end of the table cell content
  const tcEnd = xml.indexOf('</w:tc>', contentStart);
  if (tcEnd === -1) {
    return xml;
  }

  // Replace the content between </w:tcPr> and </w:tc>
  xml = xml.substring(0, contentStart) + paragraphs + xml.substring(tcEnd);

  return xml;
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
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.versionNumberOrDate, formData.versionNumberOrDate);
    }

    // Faculty Advisor
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.facultyAdvisorNA, formData.facultyAdvisorNA);

    if (!formData.facultyAdvisorNA) {
      if (formData.facultyAdvisor.name) {
        documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.faName, formData.facultyAdvisor.name);
      }
      if (formData.facultyAdvisor.department) {
        documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.faDepartment, formData.facultyAdvisor.department);
      }
      if (formData.facultyAdvisor.phone) {
        documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.faPhone, formData.facultyAdvisor.phone);
      }
      if (formData.facultyAdvisor.email) {
        documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.faEmail, formData.facultyAdvisor.email);
      }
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
    documentXml = toggleCheckboxWithContext(documentXml, 'prospective cancer tissue', 'Yes', formData.cancerTissueResearch === true);
    documentXml = toggleCheckboxWithContext(documentXml, 'prospective cancer tissue', 'No', formData.cancerTissueResearch === false);

    // PRMC number (only if cancer tissue research is yes)
    if (formData.cancerTissueResearch && formData.prmcNumber) {
      documentXml = replacePlaceholderText(documentXml, 'Click here to enter text.', formData.prmcNumber);
    }

    // Study Type
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.studyTypeDataChart, formData.studyTypeDataChart);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.studyTypeSpecimen, formData.studyTypeSpecimen);

    if (formData.specimenTypes) {
      documentXml = replacePlaceholderText(documentXml, 'Ex. – blood, tissue, corneas, etc.', formData.specimenTypes);
    }

    // Genetic analysis
    documentXml = toggleCheckboxWithContext(documentXml, 'include genetic analysis', 'Yes', formData.geneticAnalysis === true);
    documentXml = toggleCheckboxWithContext(documentXml, 'include genetic analysis', 'No', formData.geneticAnalysis === false);

    // Study Details - use SDT IDs for reliable replacement
    if (formData.objectives) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.objectives, formData.objectives);
    }

    if (formData.background) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.background, formData.background);
    }

    if (formData.references) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.references, formData.references);
    }

    // Date range - use separate SDT IDs for start and end dates
    if (formData.dateRangeFrom) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.dateRangeFrom, formData.dateRangeFrom);
    }
    if (formData.dateRangeTo) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.dateRangeTo, formData.dateRangeTo);
    }

    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.isProspective, formData.isProspective);
    // Use SDT ID for date range "Other" checkbox to avoid matching other "Other:" checkboxes
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.dateRangeOther, formData.dateRangeOther);

    // Inclusion criteria - use SDT table replacement
    const inclusionItems = formData.inclusionCriteria.filter(c => c.trim());
    if (inclusionItems.length > 0) {
      documentXml = replaceTableSdtContent(documentXml, SDT_TABLE_MAPPINGS.inclusionCriteria, inclusionItems);
    }

    // Exclusion criteria - use SDT table replacement
    const exclusionItems = formData.exclusionCriteria.filter(c => c.trim());
    if (exclusionItems.length > 0) {
      documentXml = replaceTableSdtContent(documentXml, SDT_TABLE_MAPPINGS.exclusionCriteria, exclusionItems);
    }

    // Data elements
    if (formData.nonIdentifiableDataElements) {
      documentXml = replacePlaceholderText(documentXml, 'Click or tap here to enter text', formData.nonIdentifiableDataElements);
    }

    if (formData.dataAnalysisPlan) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.dataAnalysisPlan, formData.dataAnalysisPlan);
    }

    if (formData.numberOfIndividuals) {
      documentXml = replacePlaceholderText(documentXml, 'Click or tap here to enter text.', formData.numberOfIndividuals);
    }

    // Data sources - use SDT IDs for checkboxes with split text
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.dataFromInvestigatorDept, formData.dataFromInvestigatorDept);
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.dataFromOtherDepts, formData.dataFromOtherDepts);

    // Text field for other department names (field 36)
    if (formData.dataFromOtherDeptsNames) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.dataFromOtherDeptsNames, formData.dataFromOtherDeptsNames);
    }

    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.dataFromRegistry, formData.dataFromRegistry);

    // Text field for registry IRB number (field 38)
    if (formData.dataFromRegistryIRBNumber) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.dataFromRegistryIRBNumber, formData.dataFromRegistryIRBNumber);
    }

    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.discardedSpecimens, formData.discardedSpecimens);

    // Text field for discarded specimens explanation (field 41)
    if (formData.discardedSpecimensExplanation) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.discardedSpecimensExplanation, formData.discardedSpecimensExplanation);
    }

    // Data source Other checkbox (field 42) - use SDT ID
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.dataSourceOther, formData.dataSourceOther);

    // Data source Other explanation text field (field 43)
    if (formData.dataSourceOtherExplanation) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.dataSourceOtherExplanation, formData.dataSourceOtherExplanation);
    }

    // Storage - use SDT IDs for checkboxes
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.storageREDCap, formData.storageREDCap);
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.storageSecureNetwork, formData.storageSecureNetwork);
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.storageEncryptedDevice, formData.storageEncryptedDevice);

    // Storage encrypted device type text field (field 47)
    if (formData.storageEncryptedDeviceType) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.storageEncryptedDeviceType, formData.storageEncryptedDeviceType);
    }

    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.storageSRE, formData.storageSRE);
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.storageOnCore, formData.storageOnCore);
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.storagePACS, formData.storagePACS);

    // Storage Other checkbox (field 51) - use SDT ID
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.storageOther, formData.storageOther);

    // Storage Other explanation text field (field 52)
    if (formData.storageOtherExplanation) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.storageOtherExplanation, formData.storageOtherExplanation);
    }

    // Multiple storage explanation text field (field 53)
    if (formData.multipleStorageExplanation) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.multipleStorageExplanation, formData.multipleStorageExplanation);
    }

    // Specimen storage location text field (field 54)
    if (formData.specimenStorageLocation) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.specimenStorageLocation, formData.specimenStorageLocation);
    }

    // Specimen labeling - use SDT IDs
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.specimenDirectlyLinked, formData.specimenLabeling === 'directlyLinked');
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.specimenLinkedCode, formData.specimenLabeling === 'linkedThroughCode');
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.specimenDeidentified, formData.specimenLabeling === 'fullyDeidentified');

    // Specimen labeling Other checkbox (field 55) - use SDT ID
    documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.specimenLabelingOther, formData.specimenLabeling === 'other');

    // Specimen labeling Other explanation text field (field 56)
    if (formData.specimenLabelingOther) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.specimenLabelingOtherExplanation, formData.specimenLabelingOther);
    }

    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.paperDocumentsNA, formData.paperDocumentsNA);

    // Paper documents location text field (field 57)
    if (formData.paperDocumentsLocation) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.paperDocumentsLocation, formData.paperDocumentsLocation);
    }

    // Data sharing
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataSharingNotShared, formData.dataSharingDestination === 'notShared');
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataSharingCwruUh, formData.dataSharingDestination === 'cwruUhOnly');
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataSharingOutsideUH, formData.dataSharingDestination === 'outsideUH');

    // Data sharing recipient text field (field 60)
    if (formData.dataSharingRecipient) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.dataSharingRecipient, formData.dataSharingRecipient);
    }

    // Data sharing plan text field (field 61)
    if (formData.dataSharingPlan) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.dataSharingPlan, formData.dataSharingPlan);
    }

    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataTypePHI, formData.dataTypePHI);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataTypeDeidentified, formData.dataTypeDeidentified);
    documentXml = toggleCheckbox(documentXml, CHECKBOX_MAPPINGS.dataTypeLimitedDataSet, formData.dataTypeLimitedDataSet);

    // Data retention explanation text field (field 65)
    if (formData.dataRetentionExplanation) {
      documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.dataRetentionExplanation, formData.dataRetentionExplanation);
    }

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
      // HIPAA Other checkbox (field 87) - use SDT ID for reliability
      documentXml = toggleCheckboxById(documentXml, CHECKBOX_SDT_IDS.hipaaOther, formData.hipaaIdentifiers.other);

      // HIPAA Other description text field (field 88)
      if (formData.hipaaIdentifiers.otherDescription) {
        documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.hipaaOtherDescription, formData.hipaaIdentifiers.otherDescription);
      }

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

      // PHI necessity explanation text field (field 94)
      if (formData.phiNecessityExplanation) {
        documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.phiNecessityExplanation, formData.phiNecessityExplanation);
      }

      // PHI sharing details text field (field 95)
      if (formData.phiSharingDetails) {
        documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.phiSharingDetails, formData.phiSharingDetails);
      }

      // PHI access reason Other checkbox and text field (field 97)
      documentXml = toggleCheckboxWithContext(documentXml, 'A possibility exists', 'Other:', formData.phiAccessReason === 'other');
      if (formData.phiAccessReasonOther) {
        documentXml = replaceTextContent(documentXml, SDT_MAPPINGS.phiAccessReasonOther, formData.phiAccessReasonOther);
      }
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
