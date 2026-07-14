import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text
} from "@react-email/components";

export default function OrderStatusUpdateEmail({
  name,
  reference,
  title,
  message,
  trackingUrl
}: {
  name: string;
  reference: string;
  title: string;
  message: string;
  trackingUrl: string;
}) {
  return (
    <Html>
      <Head />
      <Preview>{title}</Preview>
      <Body style={{ backgroundColor: "#f7faf8", color: "#111812", fontFamily: "Arial, sans-serif" }}>
        <Container style={{ margin: "0 auto", maxWidth: 560, padding: "32px 20px" }}>
          <Heading style={{ color: "#087443", fontSize: 24 }}>{title}</Heading>
          <Text>Hello {name},</Text>
          <Text>
            Rental order <strong>{reference}</strong>: {message}
          </Text>
          <Button
            href={trackingUrl}
            style={{
              backgroundColor: "#087443",
              borderRadius: 8,
              color: "#ffffff",
              display: "inline-block",
              fontWeight: 700,
              marginTop: 12,
              padding: "12px 18px",
              textDecoration: "none"
            }}
          >
            View order tracking
          </Button>
          <Text style={{ color: "#5d6a62", fontSize: 13 }}>
            This secure link lets you view your order status without creating an account.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
