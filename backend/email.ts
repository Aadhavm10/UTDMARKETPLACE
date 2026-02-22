import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = "UTD Marketplace <noreply@utdmarketplace.com>";

export async function sendNewMessageEmail(
  to: string,
  senderName: string,
  listingTitle: string,
  conversationUrl: string
) {
  await resend.emails.send({
    from: FROM,
    to,
    subject: `${senderName} sent you a message about "${listingTitle}"`,
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h2 style="color: #C75B12;">UTD Marketplace</h2>
        <p><strong>${senderName}</strong> is interested in your listing <strong>"${listingTitle}"</strong>.</p>
        <a href="${conversationUrl}" style="display: inline-block; padding: 12px 24px; background: #C75B12; color: white; text-decoration: none; border-radius: 6px;">View Conversation</a>
      </div>
    `,
    text: `${senderName} sent you a message about "${listingTitle}". View the conversation: ${conversationUrl}`,
  });
}

export async function sendListingExpiryEmail(
  to: string,
  listingTitle: string,
  listingUrl: string
) {
  await resend.emails.send({
    from: FROM,
    to,
    subject: `Your listing "${listingTitle}" expires in 3 days`,
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h2 style="color: #C75B12;">UTD Marketplace</h2>
        <p>Your listing <strong>"${listingTitle}"</strong> will expire in 3 days.</p>
        <a href="${listingUrl}" style="display: inline-block; padding: 12px 24px; background: #C75B12; color: white; text-decoration: none; border-radius: 6px;">Renew Listing</a>
      </div>
    `,
    text: `Your listing "${listingTitle}" expires in 3 days. Renew it: ${listingUrl}`,
  });
}

export async function sendReviewReceivedEmail(
  to: string,
  reviewerName: string,
  rating: number,
  profileUrl: string
) {
  await resend.emails.send({
    from: FROM,
    to,
    subject: `${reviewerName} left you a ${rating}-star review`,
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h2 style="color: #C75B12;">UTD Marketplace</h2>
        <p><strong>${reviewerName}</strong> left you a <strong>${rating}-star</strong> review.</p>
        <a href="${profileUrl}" style="display: inline-block; padding: 12px 24px; background: #C75B12; color: white; text-decoration: none; border-radius: 6px;">View Your Profile</a>
      </div>
    `,
    text: `${reviewerName} left you a ${rating}-star review. View your profile: ${profileUrl}`,
  });
}
