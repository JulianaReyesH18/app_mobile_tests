import React from 'react';
import Section from './Section';
import Form from './Form';
import {
  BriefSection as BriefSectionType,
  BriefForm,
} from '../../domain/entities/brief';
import useSelectedAccount from '@app/features/accounts/presentation/hooks/useSelectedAccount';

interface BriefSectionProps {
  currentSection: BriefSectionType;
  currentForm: BriefForm | null;
  isSectionIntro: boolean;
  goToNext: () => void;
  goToPrevious: () => void;
}

const BriefSection: React.FC<BriefSectionProps> = ({
  currentSection,
  currentForm,
  isSectionIntro,
  goToNext,
  goToPrevious,
}) => {
  const {selectedAccount} = useSelectedAccount();

  if (isSectionIntro) {
    return (
      <Section
        title={currentSection.title}
        description={currentSection.description}
        imageUrl={currentSection.image}
        ctaLabel={currentSection.cta || 'Siguiente'}
        onCtaPress={goToNext}
        onGoBack={goToPrevious}
      />
    );
  }
  if (currentForm) {
    return (
      <Form
        {...currentForm}
        onNext={goToNext}
        ctaLabel={currentForm.cta || 'Siguiente'}
        onGoBack={goToPrevious}
        sectionId={currentSection.id}
        accountUuid={selectedAccount?.uuid ?? ''}
      />
    );
  }
  return null;
};

export default BriefSection;
