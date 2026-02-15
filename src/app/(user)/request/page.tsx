import { SmartRequestForm } from '@/components/dashboard/user/SmartRequestForm';
import { constructMetadata } from '@/utils/seo';

export const metadata = constructMetadata({
    title: 'Request a Quote | TechFlow IT Services',
    description: 'Tell us about your IT requirements and get an enterprise-grade solution engineered for your business.',
});

export default function RequestPage() {
    return (
        <div className="bg-white dark:bg-slate-950 pt-10">
            <SmartRequestForm />
        </div>
    );
}
