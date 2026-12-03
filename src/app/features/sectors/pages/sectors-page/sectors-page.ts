import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Describes an audience identified in CCA's organizational profile.
 * The accompanying needs and services indicate relevant advisory areas,
 * not client engagements or projects already delivered by CCA.
 */
interface Sector {
  readonly id: string;
  readonly number: string;
  readonly name: string;
  readonly shortName: string;
  readonly description: string;
  readonly icon: string;
  readonly needs: readonly string[];
  readonly relatedServices: readonly SectorService[];
}

/** A link to a CCA service relevant to the selected sector. */
interface SectorService {
  readonly label: string;
  readonly route: string;
}

/** An editorial statement reflecting CCA's published advisory approach. */
interface AdvisoryPrinciple {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

/**
 * Renders CCA's intended client sectors and explains how its documented
 * communication services may support their institutional needs.
 */
@Component({
  selector: 'app-sectors-page',
  standalone: false,
  templateUrl: './sectors-page.html',
  styleUrl: './sectors-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectorsPage {
  /** Four audiences named in the Corporate Communication Advisory profile. */
  readonly sectors: readonly Sector[] = [
    {
      id: 'government',
      number: '01',
      name: 'Government Institutions & Public Agencies',
      shortName: 'Public institutions',
      description:
        'Support for clear institutional messaging, public engagement, and communication with stakeholders in Rwanda’s public-sector environment.',
      icon: 'fa-solid fa-landmark',
      needs: [
        'Institutional communication strategies',
        'Public affairs and media engagement',
        'Stakeholder messaging and crisis preparedness',
      ],
      relatedServices: [
        {
          label: 'Strategic Communication Advisory',
          route: '/services/strategic-communication-advisory',
        },
        {
          label: 'Media Relations & Events Management',
          route: '/services/media-relations-events-management',
        },
      ],
    },
    {
      id: 'corporate',
      number: '02',
      name: 'Corporations & Private-Sector Businesses',
      shortName: 'Private sector',
      description:
        'Communication advisory for businesses seeking consistent messages, stronger stakeholder relationships, and thoughtful reputation management.',
      icon: 'fa-solid fa-building',
      needs: [
        'Corporate communication and brand positioning',
        'Executive and media communication',
        'Reputation risk and crisis communication',
      ],
      relatedServices: [
        {
          label: 'Crisis Communication & Reputation Management',
          route: '/services/crisis-communication-reputation-management',
        },
        {
          label: 'Digital & Executive Communication',
          route: '/services/digital-executive-communication',
        },
      ],
    },
    {
      id: 'development',
      number: '03',
      name: 'NGOs & Development Partners',
      shortName: 'Development partners',
      description:
        'Strategic messaging, communication planning, and engagement support for organizations working with communities, institutions, and development stakeholders.',
      icon: 'fa-solid fa-handshake-angle',
      needs: [
        'Stakeholder analysis and message development',
        'Institutional content and media coordination',
        'Communication training and capacity building',
      ],
      relatedServices: [
        {
          label: 'Capacity Building & Training',
          route: '/services/capacity-building-training',
        },
        {
          label: 'Strategic Communication Advisory',
          route: '/services/strategic-communication-advisory',
        },
      ],
    },
    {
      id: 'programs',
      number: '04',
      name: 'Institutional Projects & Development Programs',
      shortName: 'Projects & programs',
      description:
        'Practical communication support for projects and programs that need clear information, coordinated events, and professional documentation.',
      icon: 'fa-solid fa-diagram-project',
      needs: [
        'Project communication and stakeholder messaging',
        'Conferences, workshops, and institutional forums',
        'Photography and visual documentation',
      ],
      relatedServices: [
        {
          label: 'Strategic Event Management & Communication',
          route: '/services/strategic-event-management',
        },
        {
          label: 'Photography & Visual Communication',
          route: '/services/photography-visual-communication',
        },
      ],
    },
  ];

  /** Principles based on the approach outlined in the company profile. */
  readonly approach: readonly AdvisoryPrinciple[] = [
    {
      number: '01',
      title: 'Understand the context',
      description:
        'Consider the organization’s objectives, environment, and stakeholder expectations.',
    },
    {
      number: '02',
      title: 'Shape the message',
      description: 'Develop clear, consistent communication grounded in credibility and relevance.',
    },
    {
      number: '03',
      title: 'Support meaningful engagement',
      description:
        'Connect strategic advice with practical media, event, and communication support.',
    },
  ];
}
