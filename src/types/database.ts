// Database types for SQLite string enums
export type Language = 'FI' | 'EN' | 'SV';
export type Status = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
export type Role = 'ADMIN' | 'EDITOR' | 'VIEWER';
export type ClientStatus = 'LEAD' | 'PROSPECT' | 'ACTIVE' | 'COMPLETED' | 'INACTIVE';
export type ProjectType = 'FOUNDATION' | 'GROWTH' | 'LEADERSHIP' | 'CUSTOM';
export type ProjectStatus = 'PLANNING' | 'IN_PROGRESS' | 'REVIEW' | 'COMPLETED' | 'ON_HOLD';
export type InquiryType = 'CONSULTATION' | 'GENERAL' | 'SUPPORT' | 'PARTNERSHIP';
export type InquiryStatus = 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'CONVERTED' | 'CLOSED';
export type LeadSource = 'WEBSITE' | 'REFERRAL' | 'GOOGLE' | 'SOCIAL' | 'EMAIL' | 'PHONE' | 'EVENT';
export type Industry = 'RESTAURANT' | 'RETAIL' | 'CONSULTING' | 'HEALTHCARE' | 'TECHNOLOGY' | 'MANUFACTURING' | 'SERVICES' | 'OTHER';
export type FollowUpType = 'EMAIL' | 'PHONE' | 'MEETING' | 'PROPOSAL' | 'CONTRACT';

// Validation arrays
export const LANGUAGES: Language[] = ['FI', 'EN', 'SV'];
export const STATUSES: Status[] = ['DRAFT', 'PUBLISHED', 'ARCHIVED'];
export const ROLES: Role[] = ['ADMIN', 'EDITOR', 'VIEWER'];
export const CLIENT_STATUSES: ClientStatus[] = ['LEAD', 'PROSPECT', 'ACTIVE', 'COMPLETED', 'INACTIVE'];
export const PROJECT_TYPES: ProjectType[] = ['FOUNDATION', 'GROWTH', 'LEADERSHIP', 'CUSTOM'];
export const PROJECT_STATUSES: ProjectStatus[] = ['PLANNING', 'IN_PROGRESS', 'REVIEW', 'COMPLETED', 'ON_HOLD'];
export const INQUIRY_TYPES: InquiryType[] = ['CONSULTATION', 'GENERAL', 'SUPPORT', 'PARTNERSHIP'];
export const INQUIRY_STATUSES: InquiryStatus[] = ['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'CLOSED'];
export const LEAD_SOURCES: LeadSource[] = ['WEBSITE', 'REFERRAL', 'GOOGLE', 'SOCIAL', 'EMAIL', 'PHONE', 'EVENT'];
export const INDUSTRIES: Industry[] = ['RESTAURANT', 'RETAIL', 'CONSULTING', 'HEALTHCARE', 'TECHNOLOGY', 'MANUFACTURING', 'SERVICES', 'OTHER'];
export const FOLLOWUP_TYPES: FollowUpType[] = ['EMAIL', 'PHONE', 'MEETING', 'PROPOSAL', 'CONTRACT'];

// Content types
export interface ContentData {
  [key: string]: any;
}

export interface ContentWithAuthor {
  id: string;
  slug: string;
  title: string;
  data: ContentData;
  language: Language;
  status: Status;
  publishedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  author: {
    name: string;
    avatar?: string | null;
  };
  type: {
    name: string;
    description?: string | null;
  };
}