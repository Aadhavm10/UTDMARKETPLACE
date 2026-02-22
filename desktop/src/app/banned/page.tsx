import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function BannedPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-destructive">Account Suspended</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Your account has been suspended due to a violation of our community
            guidelines. You are unable to access UTD Marketplace at this time.
          </p>
          <p className="text-sm text-muted-foreground">
            If you believe this is a mistake, please contact us at{" "}
            <a
              href="mailto:support@utdmarketplace.com"
              className="text-primary hover:underline"
            >
              support@utdmarketplace.com
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
