import React from 'react';
import LaravelBanner from '../../_components/Laravel/LaravelBanner/LaravelBanner';
import Framework from '../../_components/Laravel/Framework/Framework';
import LaravelCards from '../../_components/Laravel/LaravelCards/LaravelCards';
import Advantages from '../../_components/Laravel/Advantages/Advantages';
import TechFAQS from '../../_components/Laravel/TechFAQS/TechFAQS';
import LaravelRequestLifecycle from '../../_components/Laravel/LaravelRequestLifecycle';
import LaravelReveal from '../../_components/Laravel/LaravelReveal';
import { LaravelDevelopmentProcess, LaravelDevelopmentServices } from '../../_components/Laravel/LaravelServiceSections';
import LaravelProjectCTA from '../../_components/Laravel/LaravelProjectCTA';
import styles from '../../_components/Laravel/LaravelMotion.module.css';
import { getCmsData, generateCmsMetadata } from '@/lib/cms-fetch';
import CmsJsonLd from '@/components/CmsJsonLd';

export async function generateMetadata() {
  return generateCmsMetadata('/technologies/laravel', {
    title: 'Laravel Development Services | Tech Solutionor',
    description: 'Custom PHP Laravel development services, API integrations, and enterprise web applications built with Laravel framework.',
  });
}

export default async function LaravelPage() {
  let cmsContent = null;
  try {
    const cmsData = await getCmsData('/technologies/laravel');
    cmsContent = cmsData?.content || null;
  } catch (err) {
    console.error('Failed to load CMS content for Laravel page:', err);
  }

  return (
    <div>
      <CmsJsonLd path="/technologies/laravel" />
      <LaravelReveal hero>
        <LaravelBanner cmsContent={cmsContent} />
      </LaravelReveal>
      <div className={styles.pageContent}>
        <LaravelReveal>
          <Framework cmsContent={cmsContent} />
        </LaravelReveal>
        <LaravelReveal>
          <LaravelDevelopmentServices />
        </LaravelReveal>
        <LaravelReveal className="[&>section]:pb-0">
          <LaravelCards cmsContent={cmsContent} />
        </LaravelReveal>
        <LaravelReveal>
          <LaravelRequestLifecycle />
        </LaravelReveal>
        <LaravelReveal className="[&>section]:pt-0">
          <Advantages cmsContent={cmsContent} />
        </LaravelReveal>
        <LaravelReveal>
          <LaravelDevelopmentProcess />
        </LaravelReveal>
        <LaravelReveal>
          <TechFAQS cmsContent={cmsContent} />
        </LaravelReveal>
        <LaravelReveal>
          <LaravelProjectCTA />
        </LaravelReveal>
      </div>
    </div>
  );
}
