import type { ToolCategoryKey } from "@/content/roadmap";

interface UpcomingToolCopy {
  title: string;
  description: string;
}

export interface SiteDictionary {
  common: {
    siteName: string;
    brandTagline: string;
    skipToContent: string;
    comingSoon: string;
    sevenLanguagesBadge: string;
    language: string;
    selectLanguage: string;
    chooseLanguageTitle: string;
    backToHome: string;
    copy: string;
    copied: string;
    privacyBadge: string;
    notFoundTitle: string;
    notFoundHeading: string;
    notFoundDescription: string;
  };
  nav: {
    home: string;
    tools: string;
    about: string;
    privacy: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    explore: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    ctaEyebrow: string;
    ctaHeading: string;
    ctaDescription: string;
    ctaButton: string;
    rights: string;
    browserNote: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    eyebrow: string;
    headlineTop: string;
    headlineAccent: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    heroHighlightLabel: string;
    heroHighlightTitle: string;
    heroPreviewEyebrow: string;
    heroPreviewTitle: string;
    heroPreviewSamples: { label: string; value: string }[];
    toolsEyebrow: string;
    toolsTitle: string;
    toolsDescription: string;
    toolsNotice: string;
    categories: Record<ToolCategoryKey, string>;
    tools: Record<string, UpcomingToolCopy>;
    principlesEyebrow: string;
    principlesTitle: string;
    principlesDescription: string;
    principles: { title: string; description: string }[];
    aboutEyebrow: string;
    aboutHeadingLine1: string;
    aboutHeadingLine2: string;
    aboutSummary: string;
    aboutCta: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    eyebrow: string;
    titleTop: string;
    titleAccent: string;
    intro1: string;
    intro2: string;
    handNote: string[];
    capabilitiesEyebrow: string;
    capabilities: { title: string; description: string }[];
    standardsEyebrow: string;
    standardsTitle: string;
    standardsBody: string;
    standardsCta: string;
  };
  privacy: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    eyebrow: string;
    title: string;
    intro: string;
    handNote: string[];
    summaryEyebrow: string;
    summaryRows: { topic: string; policy: string }[];
    sections: { heading: string; paragraphs: string[] }[];
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    eyebrow: string;
    title: string;
    subtitle: string;
    intro: string;
    handNote: string[];
    directTitle: string;
    availability: string;
    replyTime: string;
    writeEmail: string;
    copyEmail: string;
    emailCopied: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    validation: {
      nameRequired: string;
      emailInvalid: string;
      subjectRequired: string;
      messageMin: string;
    };
    paths: {
      toolsTitle: string;
      toolsDescription: string;
      toolsBullets: string[];
      partnerTitle: string;
      partnerDescription: string;
      partnerBullets: string[];
    };
  };
}
