import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Terms of Service</CardTitle>
          <p className="text-sm text-muted-foreground">Last updated: February 2026</p>
        </CardHeader>
        <CardContent className="prose prose-sm dark:prose-invert max-w-none space-y-6">
          <section>
            <h2 className="text-lg font-semibold">1. Eligibility</h2>
            <p>
              UTD Marketplace is exclusively for currently enrolled students at
              the University of Texas at Dallas. You must authenticate with your
              @utdallas.edu Microsoft account to use the platform.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">2. User Responsibilities</h2>
            <p>
              Users are solely responsible for the accuracy of their listings,
              the legality of items sold, and the conduct of any transactions
              arranged through the platform. UTD Marketplace is a venue for
              connecting buyers and sellers and does not participate in
              transactions.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">3. Prohibited Items</h2>
            <p>The following items may not be listed:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Weapons or ammunition</li>
              <li>Drugs, alcohol, or tobacco products</li>
              <li>Stolen property</li>
              <li>Counterfeit goods</li>
              <li>Anything illegal under federal, state, or local law</li>
              <li>Academic work or completed assignments</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold">4. Transactions</h2>
            <p>
              All transactions occur directly between buyers and sellers. UTD
              Marketplace does not process payments, provide escrow, or guarantee
              the quality of items. We recommend meeting in public campus
              locations for exchanges.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">5. Account Suspension</h2>
            <p>
              Accounts may be suspended or permanently banned for violations of
              these terms, including but not limited to: listing prohibited items,
              harassment, scam activity, or misuse of the reporting system.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">6. Limitation of Liability</h2>
            <p>
              UTD Marketplace is provided &quot;as is&quot; without warranties of any kind.
              We are not responsible for disputes between users, the quality of
              items, or any losses arising from use of the platform.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold">7. Changes to Terms</h2>
            <p>
              We may update these terms at any time. Continued use of the
              platform constitutes acceptance of the revised terms.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
