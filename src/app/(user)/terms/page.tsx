import { LegalLayout, TermsContent } from '@/components/dashboard/user/Legal';
import { constructMetadata } from '@/utils/seo';

export const metadata = constructMetadata({
    title: 'Terms of Service',
    description: 'Legal terms and conditions for using TechFlow IT Services.',
});

export default function TermsPage() {
    return (
        <LegalLayout title="Terms of Service">
            <TermsContent />
        </LegalLayout>
    );
}
