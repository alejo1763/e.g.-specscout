import React from 'react';
import Modal from './Modal.jsx';
import { SITE } from '../config/affiliate.js';

const P = ({ children }) => <p className="mb-3 leading-relaxed text-slate-700">{children}</p>;
const H = ({ children }) => <h3 className="mb-2 mt-5 font-serif text-lg font-bold">{children}</h3>;

const PAGES = {
  disclosure: {
    title: 'Affiliate Disclosure',
    body: (
      <>
        <P><strong>As an Amazon Associate I earn from qualifying purchases.</strong></P>
        <P>{SITE.name} is a participant in the Amazon Services LLC Associates Program (and equivalent programs in other Amazon marketplaces), affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon sites.</P>
        <P>When you click a link to Amazon on this site and make a qualifying purchase, we may receive a commission at no additional cost to you. This never influences our specifications data or how products are presented: comparisons are built from published manufacturer and retailer specifications, shown in the same format for every product.</P>
        <P>Prices and availability shown on this site are accurate as of the date and time indicated and are subject to change. Any price displayed on Amazon at the time of purchase will apply to the purchase of the product.</P>
        <P>Where Amazon does not ship an item to your country, we say so, and we may link to alternative marketplaces. Links to Amazon.com for international shoppers are also affiliate links.</P>
      </>
    ),
  },
  privacy: {
    title: 'Privacy Policy',
    body: (
      <>
        <P><em>Template — have it reviewed for the laws that apply to you (GDPR/CCPA, etc.) and update it if you add analytics or ads.</em></P>
        <H>What we collect</H>
        <P>{SITE.name} does not require an account. To show the right Amazon store and shipping information, we determine your approximate country from your network request (IP-based country code provided by our hosting provider, which we do not store), your browser time zone and language settings. If you choose a country manually, that choice is saved in your browser's local storage on your device only.</P>
        <H>Cookies and third parties</H>
        <P>When you click an Amazon link, Amazon and its Associates Program may set cookies and track the referral, as described in Amazon's privacy notice. Our fonts and country flag images are loaded from Google Fonts and flagcdn.com, which may receive your IP address.</P>
        <H>Your rights</H>
        <P>Because we do not keep personal profiles, there is generally no personal data for us to access or delete. For any privacy question contact {SITE.contactEmail}.</P>
      </>
    ),
  },
  about: {
    title: 'About / How We Compare Products',
    body: (
      <>
        <P>{SITE.name} helps shoppers around the world compare products on the specifications that matter, in one consistent format.</P>
        <H>How we compare</H>
        <P><strong>1. Specifications first.</strong> Every product is shown with the same structured spec table so you can compare like with like, up to three products side-by-side.</P>
        <P><strong>2. Sources.</strong> Specifications, ratings and prices are drawn from Amazon's Product Advertising API and manufacturer-published data. We show the date and time prices were retrieved.</P>
        <P><strong>3. Independence.</strong> We earn commissions on qualifying Amazon purchases, but products aren't ranked by commission rate.</P>
        <P><strong>4. Global availability.</strong> We detect your country and show whether Amazon ships there directly. If it doesn't, we explain your options (package forwarding, local marketplaces).</P>
        <H>Contact</H>
        <P>{SITE.contactEmail}</P>
      </>
    ),
  },
};

export default function LegalPage({ page, onClose }) {
  const content = PAGES[page];
  if (!content) return null;
  return <Modal title={content.title} onClose={onClose}>{content.body}</Modal>;
}
