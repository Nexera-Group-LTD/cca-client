import { ChangeDetectionStrategy, Component } from '@angular/core';

/* ==========================================================================
   TEAM MEMBER INTERFACE
   ========================================================================== */

/**
 * Represents a CCA team member or an organizational role awaiting
 * confirmation of the assigned individual.
 */
interface TeamMember {
  readonly id: string;
  readonly name?: string;
  readonly role: string;
  readonly description?: string;
  readonly image: string;
  readonly imageIsPlaceholder?: boolean;
  readonly linkedin?: string;
  readonly x?: string;
  readonly instagram?: string;
}

/* ==========================================================================
   TEAM PRINCIPLE INTERFACE
   ========================================================================== */

/**
 * Describes a principle guiding CCA's communication advisory approach.
 */
interface TeamPrinciple {
  readonly number: string;
  readonly title: string;
  readonly detail: string;
}

/* ==========================================================================
   TEAM PAGE COMPONENT
   ========================================================================== */

/**
 * Presents CCA's organizational structure, team members,
 * professional expertise, and shared advisory principles.
 *
 * Team member information is managed through a centralized array.
 * Unconfirmed individuals use illustrative photographs until
 * verified member information becomes available.
 */
@Component({
  selector: 'app-team-page',
  standalone: false,
  templateUrl: './team-page.html',
  styleUrl: './team-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamPage {
  /* ==========================================================================
     DEFAULT ASSETS
     ========================================================================== */

  /**
   * Default image used when individual team photographs
   * have not yet been provided.
   */
  readonly defaultTeamImage = '/images/team.jpeg';

  /* ==========================================================================
     TEAM MEMBERS
     ========================================================================== */

  /**
   * CCA organizational roles based on the company profile.
   *
   * Names and social media URLs should only be added after
   * confirmation from the company.
   */
  readonly team: readonly TeamMember[] = [
    {
      id: 'founder-ceo',
      name: 'Eric SHYAKA',
      role: 'Founder & CEO',
      description:
        'Leads CCA’s strategic vision and advisory practice, guiding organizations in building credible reputations, strengthening stakeholder relationships, and achieving meaningful communication outcomes.',
      image: '/images/ceo.png',
      imageIsPlaceholder: false,
    },
    {
      id: 'communication-expert',
      name: 'Marcel NTAWIHEBA',
      role: 'Associate Communication Expert',
      description:
        'Develops strategic communication approaches that strengthen institutional messaging, enhance stakeholder engagement, and align communication initiatives with organizational objectives.',
      image: '/images/ase.png',
      imageIsPlaceholder: false,
    },
    {
      id: 'media-digital',
      name: 'Yvan KUBWIMANA',
      role: 'Media & Digital Specialist',
      description:
        'Brings institutional stories to life through strategic media engagement, digital communication, and compelling content that strengthens visibility and connects organizations with their audiences.',
      image: '/images/mds.png',
      imageIsPlaceholder: false,
    },
  ];

  /* ==========================================================================
     SHARED PRINCIPLES
     ========================================================================== */

  /**
   * Principles reflecting CCA's documented advisory approach
   * and professional communication commitments.
   */
  readonly principles: readonly TeamPrinciple[] = [
    {
      number: '01',
      title: 'Strategic insight',
      detail:
        'Understanding communication objectives, institutional challenges, and the audiences that matter.',
    },
    {
      number: '02',
      title: 'Local perspective',
      detail:
        'Applying knowledge of Rwanda’s institutional environment and public-sector communication context.',
    },
    {
      number: '03',
      title: 'Professional standards',
      detail:
        'Prioritizing ethical communication, clarity, credibility, and lasting stakeholder trust.',
    },
  ];

  /* ==========================================================================
     TEAM DISPLAY HELPERS
     ========================================================================== */

  /**
   * Returns the most appropriate visible heading for a team card.
   *
   * A verified name takes priority; otherwise, the organizational
   * role is displayed.
   */
  getMemberHeading(member: TeamMember): string {
    return member.name?.trim() || member.role;
  }

  /**
   * Determines whether a team member has any available
   * social media profile links.
   */
  hasSocialLinks(member: TeamMember): boolean {
    return Boolean(member.linkedin || member.x || member.instagram);
  }

  /**
   * Returns accessible image alternative text.
   *
   * Placeholder images are identified as illustrative rather
   * than being presented as photographs of actual employees.
   */
  getImageAlt(member: TeamMember): string {
    if (member.imageIsPlaceholder) {
      return `Illustrative portrait for ${member.role}`;
    }
    if (member.name) {
      return `Portrait of ${member.name}`;
    }
    return `Team portrait for ${member.role}`;
  }
}
