import type { StaticImageData } from 'next/image';
import cyberSquadImage from '../assets/CyberSquadInc-Landing-Page.png';
import applygoalImage from '../assets/og-image-applygoal.jpg';
import applygoalCrmImage from '../assets/ApplyGoal-CRM-Panel.jpg';
import jrSakifImage from '../assets/Jubaier-Rayan-Portfolio.jpg';
import bdjobsRecruiterImage from '../assets/bdjobs-recruiter.png';
import recellImage from '../assets/ReCell UX Case Study.png';
import appleGadgetsImage from '../assets/AG_OG.png';
import agComputersImage from '../assets/AGcomputer_OG.png';
import agMartWebImage from '../assets/AGmart_OG.png';
import agMartAppImage from '../assets/AGmart_app_OG.png';
import nextHrWebImage from '../assets/NextHR_web_OG.png';
import nextBookImage from '../assets/Nextbook_OG.png';
import bdjobsImage from '../assets/Bdjobs_OG.png';

export type ProjectIconName = 'briefcase' | 'building' | 'globe' | 'monitor' | 'smartphone' | 'users';

export type PortfolioProject = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  icon: ProjectIconName;
  color: string;
  image?: StaticImageData;
  link?: string;
};

export const projects: PortfolioProject[] = [
  { title: 'Applygoal CRM', category: 'CRM Application', description: 'The Applygoal CRM platform for managing application-related workflows.', tags: ['CRM', 'Web App', 'Workflow Design'], icon: 'briefcase', color: 'from-emerald-500 to-teal-600', image: applygoalCrmImage, link: 'https://crm.applygoal.com/' },
  { title: 'NextBook - POS (ongoing)', category: 'Point of Sale System', description: 'Ongoing design of NextBook, an internal point of sale system for Apple Gadgets.', tags: ['POS', 'Enterprise', 'Workflow Design', 'Ongoing'], icon: 'briefcase', color: 'from-cyan-500 to-blue-600', image: nextBookImage },
  { title: 'NextHR - HRM (web) (ongoing)', category: 'Human Resource Management System', description: 'Ongoing design of NextHR, an internal human resource management system for Apple Gadgets.', tags: ['HRM', 'Web', 'Enterprise', 'Workflow Design', 'Ongoing'], icon: 'briefcase', color: 'from-cyan-500 to-blue-600', image: nextHrWebImage, link: 'https://nexthr.wenextlab.com/' },
  { title: 'NextHR - HRM (Mobile apps) (ongoing)', category: 'Human Resource Management Mobile App', description: 'Ongoing design of the NextHR mobile app, extending Apple Gadgets’ internal HRM workflows to mobile.', tags: ['HRM', 'Mobile App', 'Enterprise', 'Workflow Design', 'Ongoing'], icon: 'smartphone', color: 'from-cyan-500 to-blue-600' },
  { title: 'AG Mart Web', category: 'eCommerce', description: 'Web shopping experience design for AG Mart, with a focus on usability across the online shopping journey.', tags: ['eCommerce', 'Web', 'Product Design'], icon: 'globe', color: 'from-purple-500 to-blue-500', image: agMartWebImage, link: 'https://agmart.com.bd' },
  { title: 'AG Mart App', category: 'eCommerce Mobile App', description: 'Mobile shopping experience design for the AG Mart app.', tags: ['eCommerce', 'Mobile App', 'Product Design'], icon: 'smartphone', color: 'from-purple-500 to-blue-500', image: agMartAppImage, link: 'https://play.google.com/store/apps/details?id=com.nextlab.agmart&pcampaignid=web_share' },
  { title: 'AG Computers Web', category: 'eCommerce', description: 'An eCommerce website for AG Computers, showcasing Apple products and services to customers.', tags: ['Web Design', 'eCommerce'], icon: 'globe', color: 'from-cyan-500 to-blue-600', image: agComputersImage, link: 'https://agcomputers.com.bd/' },
  { title: 'Recell UX Case Study', category: 'Independent UX Case Study', description: 'An independent UX case study exploring a product problem, user needs, and a proposed user-centered solution.', tags: ['UX Research', 'Case Study', 'Product Design'], icon: 'smartphone', color: 'from-emerald-500 to-teal-600', image: recellImage },
  { title: 'Bdjobs Employer Web & App', category: 'Recruitment Platform', description: 'Employer-facing web and mobile recruitment experience for Bdjobs.', tags: ['Recruitment', 'Web', 'Mobile App'], icon: 'building', color: 'from-sky-500 to-blue-700', image: bdjobsRecruiterImage, link: 'https://recruiter.bdjobs.com/' },
  { title: 'Bdjobs Web & App', category: 'Job Platform', description: 'Web and mobile experiences for job seekers using the Bdjobs platform.', tags: ['Job Portal', 'Web', 'Mobile App'], icon: 'users', color: 'from-orange-500 to-rose-500', image: bdjobsImage, link: 'https://bdjobs.com/h/' },
  { title: 'Apple Gadgets Web & App', category: 'eCommerce', description: 'UX/UI improvements for the eCommerce website and mobile app, focused on navigation, shopping journeys, and purchase interactions.', tags: ['eCommerce', 'Web', 'Mobile App', 'UX Optimization'], icon: 'smartphone', color: 'from-orange-500 to-rose-500', image: appleGadgetsImage, link: 'https://www.applegadgetsbd.com/' },
  { title: 'Cyber Squad Inc.', category: 'Company Website', description: 'Web design and product experience work for Cyber Squad Inc.', tags: ['Web Design', 'Company Website'], icon: 'globe', color: 'from-cyan-500 to-blue-600', image: cyberSquadImage, link: 'https://cybersquadinc.com/' },
  { title: 'Applygoal', category: 'Education Platform', description: 'A web experience for Applygoal and its education application services.', tags: ['Web', 'Education', 'Product Design'], icon: 'monitor', color: 'from-violet-500 to-indigo-600', image: applygoalImage, link: 'https://applygoal.com/' },
  { title: 'JR Sakif Portfolio', category: 'Personal Portfolio', description: 'A personal portfolio website created for JR Sakif.', tags: ['Portfolio', 'Web Design'], icon: 'smartphone', color: 'from-fuchsia-500 to-purple-600', image: jrSakifImage, link: 'https://jrsakif.com/' },
];
