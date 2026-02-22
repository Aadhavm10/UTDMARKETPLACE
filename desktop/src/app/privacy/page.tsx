import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Privacy Policy</CardTitle>
          <p className="text-sm text-muted-foreground">Last updated: February 2026</p>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none space-y-6">
          <section>
            <h2 className="text-lg font-semibold">1. Information We Collect</h2>
            <p>When you sign in, we receive the following from your Microsoft account:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Email address (@utdallas.edu)</li>
              <li>Display name</li>
              <li>Profile photo (if available)</li>
            </ul>
            <p>We also collect data you provide through using the platform:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Listing information (titles, descriptions, images, prices)</li>
              <li>Messages sent to other users</li>
              <li>Reviews and ratings</li>
              <li>Reports filed</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold">2. How We Use Your Data</h2>
            <p>Your data is used to:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Provide and operate the marketplace</li>
              <li>Display your profile and listings to other users</li>
              <li>Facilitate messaging between buyers and sellers</li>
              <li>Send transactional notifications (new messages, expiring listings)</li>
              <li>Enforce community guidelines and investigate reports</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold">3. Data Sharing</h2>
            <p>
              We do not sell your personal data to third parties. Your data is
              only shared with the services needed to operate the platform
              (Supabase for database hosting, Resend for email notifications).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">4. Data Storage</h2>
            <p>
              Your data is stored in Supabase (cloud-hosted PostgreSQL). Images
              are stored in Supabase Storage. All data is transmitted over
              encrypted HTTPS connections.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">5. Account Deletion</h2>
            <p>
              You may request deletion of your account and associated data by
              contacting us at{" "}
              <a href="mailto:support@utdmarketplace.com" className="text-primary">
                support@utdmarketplace.com
              </a>
              . We will process deletion requests within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">6. Changes to This Policy</h2>
            <p>
              We may update this privacy policy. Significant changes will be
              communicated via email or in-app notification.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
