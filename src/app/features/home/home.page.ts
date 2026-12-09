import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ContactSectionComponent } from './sections/contact-section/contact-section.component';
import { ExperienceSectionComponent } from './sections/experience-section/experience-section.component';
import { HeroSectionComponent } from './sections/hero-section/hero-section.component';
import { ProjectsSectionComponent } from './sections/projects-section/projects-section.component';
import { SkillsSectionComponent } from './sections/skills-section/skills-section.component';

@Component({
  selector: 'hgv-home-page',
  standalone: true,
  imports: [
    HeroSectionComponent,
    ProjectsSectionComponent,
    SkillsSectionComponent,
    ExperienceSectionComponent,
    ContactSectionComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hgv-hero-section />
    <hgv-projects-section />
    <hgv-skills-section />
    <hgv-experience-section />
    <hgv-contact-section />
  `,
})
export class HomePage {}
