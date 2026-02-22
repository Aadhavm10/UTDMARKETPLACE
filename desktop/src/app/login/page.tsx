"use client";

import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import { Suspense } from "react";

function LoginContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="items-center space-y-4 pb-2">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span className="text-lg font-bold text-primary-foreground">
                U
              </span>
            </div>
            <span className="text-2xl font-bold">UTD Marketplace</span>
          </div>
          <p className="text-center text-muted-foreground">
            Buy, sell, and trade with fellow Comets
          </p>
        </CardHeader>
        <CardContent className="space-y-6 pt-4">
          {error === "InvalidDomain" && (
            <div className="rounded-md bg-destructive/10 p-3 text-center text-sm text-destructive">
              Only @utdallas.edu email addresses are allowed. Please sign in
              with your UTD Microsoft account.
            </div>
          )}

          <Button
            className="w-full"
            size="lg"
            onClick={() =>
              signIn("microsoft-entra-id", { callbackUrl })
            }
          >
            <svg
              className="mr-2 h-5 w-5"
              viewBox="0 0 21 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="1" y="1" width="9" height="9" fill="#F25022" />
              <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
              <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
              <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
            </svg>
            Sign in with Microsoft
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            Use your @utdallas.edu email to sign in
          </p>

          <div className="flex justify-center gap-4 text-xs text-muted-foreground">
            <Link href="/terms" className="hover:underline">
              Terms of Service
            </Link>
            <Link href="/privacy" className="hover:underline">
              Privacy Policy
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginContent />
    </Suspense>
  );
}
