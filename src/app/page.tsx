
import { Hero } from '@/components/dashboard/user/Hero';
import { ServicesGrid } from '@/components/dashboard/user/ServicesGrid';
import { Workflow } from '@/components/dashboard/user/Workflow';
import { Portfolio } from '@/components/dashboard/user/Portfolio';
import { AboutUs } from '@/components/dashboard/user/AboutUs';
import { SmartRequestForm } from '@/components/dashboard/user/SmartRequestForm';
import { constructMetadata } from '@/utils/seo';
import Pricing from '@/components/dashboard/user/Pricing';

export const metadata = constructMetadata({
  title: 'Enterprise Software & Cloud Solutions',
  description: 'Scalable solutions for digital excellence. We deliver high-impact software, mobile apps, and cloud infrastructure.',
});

export default function UserPage() {
  return (
    <>
      <Hero />
      <div id="services">
        <ServicesGrid />
      </div>
      <div id="about">
        <AboutUs />
      </div>
      {/* <div id="portfolio">
        <Portfolio />
      </div> */}
      {/* <div id="workflow">
        <Workflow />
      </div> */}
      <div id="request">
        <SmartRequestForm />
      </div>
       <div id="pricing">
        <Pricing />
      </div>
    </>
  );
}