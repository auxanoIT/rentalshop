import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text
} from "@react-email/components";

export default function LeadMagnetEmail({
  name,
  title,
  preview,
  pdfUrl
}: {
  name?: string;
  title: string;
  preview: string;
  pdfUrl: string;
}) {
  const greeting = name ? `Hi ${name},` : "Hi,";

  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Body style={{ backgroundColor: "#f7faf8", color: "#111812", fontFamily: "Arial, sans-serif" }}>
        <Container style={{ margin: "0 auto", maxWidth: 600, padding: "32px 20px" }}>
          <Section style={{ backgroundColor: "#ffffff", border: "1px solid #d9e2dc", borderRadius: 10, padding: 28 }}>
            <Heading style={{ color: "#087443", fontSize: 24, lineHeight: "32px", margin: "0 0 18px" }}>
              Your ITShop guide is ready
            </Heading>
            <Text style={{ fontSize: 16, lineHeight: "26px" }}>{greeting}</Text>
            <Text style={{ fontSize: 16, lineHeight: "26px" }}>
              Thanks for your interest in ITShop Equipment Leasing. Here is the download link for{" "}
              <strong>{title}</strong>.
            </Text>
            <Button
              href={pdfUrl}
              style={{
                backgroundColor: "#087443",
                borderRadius: 999,
                color: "#ffffff",
                display: "inline-block",
                fontSize: 15,
                fontWeight: 700,
                margin: "14px 0 10px",
                padding: "13px 22px",
                textDecoration: "none"
              }}
            >
              Download the PDF
            </Button>
            <Text style={{ color: "#5f6f66", fontSize: 14, lineHeight: "22px" }}>
              This guide can help you plan laptop rentals for trainings, exams, events, office
              projects, temporary teams, and other IT equipment needs in Nigeria.
            </Text>
            <Hr style={{ borderColor: "#d9e2dc", margin: "24px 0" }} />
            <Text style={{ fontSize: 15, lineHeight: "24px" }}>
              If you need a custom specification, bulk laptop rental, or help choosing the right
              device, reply to this email and our team will guide you.
            </Text>
            <Text style={{ color: "#5f6f66", fontSize: 14, lineHeight: "22px" }}>
              Best regards,
              <br />
              The ITShop Team
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
