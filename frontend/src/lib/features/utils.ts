export interface AllResumesKeys {
  id: string;
  darkTheme: string;
  showSettings: string;
}

export interface ResumeKeys {
  sidebarWidth: string;
  color: string;
}

export interface HeaderKeys {
  isVisible: string;
  profilePicture: string;
  fullName: string;
  age: string;
}

export interface InformationKeys {
  isVisible: string;
  title: string;
  email: string;
  phone: string;
  city: string;
}

export interface KnowledgeKeys {
  isVisible: string;
  title: string;
  currentGroupId: string;
  groups: string;
}

export interface LanguagesKeys {
  isVisible: string;
  title: string;
  currentLanguageId: string;
  items: string;
}

export interface LicensesKeys {
  isVisible: string;
  title: string;
  moped: string;
  car: string;
  motorcycle: string;
  heavyTruck: string;
  passengerTransport: string;
  trailer: string;
}

export interface HeadingKeys {
  isVisible: string;
  title: string;
  subTitle: string;
}

export interface SchoolingKeys {
  isVisible: string;
  title: string;
  currentTrainingId: string;
  trainings: string;
  arePeriodsAboveTrainings: string;
}

export interface CareerKeys {
  isVisible: string;
  title: string;
  currentExperienceId: string;
  experiences: string;
  arePeriodsAboveExperiences: string;
}

export interface Keys {
  resume: ResumeKeys;
  sidebar: {
    header: HeaderKeys;
    information: InformationKeys;
    knowledge: KnowledgeKeys;
    languages: LanguagesKeys;
    licenses: LicensesKeys;
  };
  content: {
    heading: HeadingKeys;
    schooling: SchoolingKeys;
    career: CareerKeys;
  };
}
