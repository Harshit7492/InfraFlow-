import { LegalLayout, PrivacyContent } from '@/components/dashboard/user/Legal';
import { constructMetadata } from '@/utils/seo';

export const metadata = constructMetadata({
    title: 'Privacy Policy',
    description: 'How we handle your data at TechFlow IT Services.',
});

export default function PrivacyPage() {
    return (
        <LegalLayout title="Privacy Policy">
            <PrivacyContent />
        </LegalLayout>
    );
}
