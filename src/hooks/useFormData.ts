import { useState, useCallback } from 'react';
import { IRBFormData, defaultFormData, FormSection, FORM_SECTIONS } from '../types/form';

export interface ValidationError {
  field: string;
  message: string;
}

export interface UseFormDataReturn {
  formData: IRBFormData;
  currentSection: FormSection;
  currentSectionIndex: number;
  setCurrentSection: (section: FormSection) => void;
  updateField: <K extends keyof IRBFormData>(field: K, value: IRBFormData[K]) => void;
  updateNestedField: <K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => void;
  goToNextSection: () => void;
  goToPreviousSection: () => void;
  canGoNext: boolean;
  canGoPrevious: boolean;
  validateCurrentSection: () => ValidationError[];
  validateAllSections: () => ValidationError[];
  isComplete: boolean;
  saveFormData: () => void;
  loadFormData: (file: File) => Promise<void>;
}

export function useFormData(): UseFormDataReturn {
  const [formData, setFormData] = useState<IRBFormData>(defaultFormData);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);

  const currentSection = FORM_SECTIONS[currentSectionIndex].id;

  const updateField = useCallback(<K extends keyof IRBFormData>(
    field: K,
    value: IRBFormData[K]
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const updateNestedField = useCallback(<K extends keyof IRBFormData>(
    field: K,
    nestedField: string,
    value: unknown
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: {
        ...(prev[field] as object),
        [nestedField]: value,
      },
    }));
  }, []);

  const setCurrentSection = useCallback((section: FormSection) => {
    const index = FORM_SECTIONS.findIndex((s) => s.id === section);
    if (index !== -1) {
      setCurrentSectionIndex(index);
    }
  }, []);

  const goToNextSection = useCallback(() => {
    if (currentSectionIndex < FORM_SECTIONS.length - 1) {
      setCurrentSectionIndex((prev) => prev + 1);
    }
  }, [currentSectionIndex]);

  const goToPreviousSection = useCallback(() => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex((prev) => prev - 1);
    }
  }, [currentSectionIndex]);

  const validateCurrentSection = useCallback((): ValidationError[] => {
    const errors: ValidationError[] = [];
    const section = currentSection;

    switch (section) {
      case 'basicInfo':
        if (!formData.protocolTitle.trim()) {
          errors.push({ field: 'protocolTitle', message: 'Protocol title is required' });
        }
        if (!formData.principalInvestigator.name.trim()) {
          errors.push({ field: 'piName', message: 'Principal investigator name is required' });
        }
        if (!formData.principalInvestigator.department.trim()) {
          errors.push({ field: 'piDepartment', message: 'Principal investigator department is required' });
        }
        if (!formData.principalInvestigator.email.trim()) {
          errors.push({ field: 'piEmail', message: 'Principal investigator email is required' });
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.principalInvestigator.email)) {
          errors.push({ field: 'piEmail', message: 'Please enter a valid email address' });
        }
        if (!formData.principalInvestigator.phone.trim()) {
          errors.push({ field: 'piPhone', message: 'Principal investigator phone is required' });
        }
        break;

      case 'studyClassification':
        if (!formData.protocolOrigin) {
          errors.push({ field: 'protocolOrigin', message: 'Protocol origin is required' });
        }
        if (formData.disapprovedByOtherIRB === null) {
          errors.push({ field: 'disapprovedByOtherIRB', message: 'Please answer the IRB disapproval question' });
        }
        if (formData.multiSiteStudy === null) {
          errors.push({ field: 'multiSiteStudy', message: 'Please answer the multi-site study question' });
        }
        if (formData.cancerTissueResearch === null) {
          errors.push({ field: 'cancerTissueResearch', message: 'Please answer the cancer tissue research question' });
        }
        if (!formData.studyTypeDataChart && !formData.studyTypeSpecimen) {
          errors.push({ field: 'studyType', message: 'Please select at least one study type' });
        }
        if (formData.geneticAnalysis === null) {
          errors.push({ field: 'geneticAnalysis', message: 'Please answer the genetic analysis question' });
        }
        break;

      case 'studyDetails':
        if (!formData.objectives.trim()) {
          errors.push({ field: 'objectives', message: 'Objectives are required' });
        }
        if (!formData.background.trim()) {
          errors.push({ field: 'background', message: 'Background is required' });
        }
        break;

      // Add more section validations as needed
      default:
        break;
    }

    return errors;
  }, [currentSection, formData]);

  const validateAllSections = useCallback((): ValidationError[] => {
    const allErrors: ValidationError[] = [];

    // Basic info validation
    if (!formData.protocolTitle.trim()) {
      allErrors.push({ field: 'protocolTitle', message: 'Protocol title is required' });
    }
    if (!formData.principalInvestigator.name.trim()) {
      allErrors.push({ field: 'piName', message: 'Principal investigator name is required' });
    }
    if (!formData.principalInvestigator.email.trim()) {
      allErrors.push({ field: 'piEmail', message: 'Principal investigator email is required' });
    }
    if (!formData.principalInvestigator.phone.trim()) {
      allErrors.push({ field: 'piPhone', message: 'Principal investigator phone is required' });
    }
    if (!formData.principalInvestigator.department.trim()) {
      allErrors.push({ field: 'piDepartment', message: 'Principal investigator department is required' });
    }

    return allErrors;
  }, [formData]);

  const isComplete = validateAllSections().length === 0;

  const saveFormData = useCallback(() => {
    const dataStr = JSON.stringify(formData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `irb-form-draft-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [formData]);

  const loadFormData = useCallback(async (file: File): Promise<void> => {
    const text = await file.text();
    const data = JSON.parse(text) as IRBFormData;
    setFormData(data);
  }, []);

  return {
    formData,
    currentSection,
    currentSectionIndex,
    setCurrentSection,
    updateField,
    updateNestedField,
    goToNextSection,
    goToPreviousSection,
    canGoNext: currentSectionIndex < FORM_SECTIONS.length - 1,
    canGoPrevious: currentSectionIndex > 0,
    validateCurrentSection,
    validateAllSections,
    isComplete,
    saveFormData,
    loadFormData,
  };
}
