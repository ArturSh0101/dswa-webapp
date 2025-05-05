"use client"

import React from "react"
import {
  Container,
  Typography,
  Box,
  Link,
  List,
  ListItem,
  Divider,
} from "@mui/material"
import { Email, Language } from "@mui/icons-material"

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <Box mb={6}>
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
        {title}
      </Typography>
      {children}
    </Box>
)

export default function TermsPage() {
  return (
      <Container sx={{ py: 9 }}>
        <Box textAlign="center" mb={4}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Terms of Service
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Last updated: May 2, 2025
          </Typography>
        </Box>

          <Typography variant="body1" sx={{ mt: 2 }}>
              Welcome, and thank you for choosing <strong>Diginnovain LLC</strong> (<strong>“Diginnovain”, “we”, “our”,</strong> or <strong>“us”</strong>).
              These Terms of Service (<strong>“Terms”</strong>) govern your access to and use of our products, software, browser extensions, APIs, and
              services provided through our website{' '}
              <Link href="https://www.diginnovain.com" target="_blank" rel="noopener noreferrer">
                  https://www.diginnovain.com
              </Link>{' '}
              and any related platforms (collectively, the <strong>“Services”</strong>).
          </Typography>

        <Divider sx={{ my: 6 }} />

        <Section title="1. Acceptance of Terms">
          <Typography paragraph>
            By accessing or using our Services, you agree to be legally bound by these Terms and our Privacy Policy. If you are entering into these Terms on behalf of an organization, you represent that you have the authority to bind that organization to these Terms. If you do not agree to these Terms, do not use the Services.
          </Typography>
        </Section>

        <Section title="2. Modifications">
          <Typography paragraph>
            We may update these Terms periodically. Changes will be posted on our website with a revised last updated date. Material changes may also be communicated via email or in-app notification. Continued use of the Services after any modification constitutes acceptance of the new Terms.
          </Typography>
        </Section>

        <Section title="3. Eligibility">
          <Typography paragraph>
            You may not use the Services if prohibited by applicable laws.
          </Typography>
        </Section>

        <Section title="4. Account Responsibility">
          <Typography paragraph>
            You are responsible for maintaining the confidentiality of your account credentials. All activity under your account is your responsibility. Notify us immediately of any unauthorized use. We are not liable for losses resulting from your failure to safeguard credentials.
          </Typography>
        </Section>

        <Section title="5. Use of Services">
          <Typography paragraph>
            You agree to use the Services in compliance with all applicable laws and regulations. You may not:
          </Typography>
          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>Engage in unauthorized access, reverse engineering, or tampering with the Services</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Use the Services to access or extract data in violation of third-party rights or contracts</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Upload or store sensitive personal data unless permitted by law and our policies</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Circumvent access limits, rate limits, or security mechanisms.</ListItem>
          </List>
          <Typography paragraph>
            We reserve the right to suspend or terminate accounts that violate these terms.
          </Typography>
        </Section>

        <Section title="6. Pricing and Billing">
          <Typography paragraph><strong>6.1 Pricing Model</strong></Typography>
          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>Fixed Monthly Subscription Fee: Grants access to core product features</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Variable Usage Fee for Chat: A per-chat fee applies each time the chat function is used</ListItem>
          </List>
          <Typography paragraph><strong>6.2 Monthly Subscription Fee</strong></Typography>
          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>Charged automatically every billing cycle</ListItem>
            <ListItem sx={{ display: 'list-item' }}>If payment fails, your account will be locked until payment is received</ListItem>
            <ListItem sx={{ display: 'list-item' }}>You are responsible for maintaining valid and funded payment credentials</ListItem>
          </List>
          <Typography paragraph><strong>6.3 Chat Usage Fee</strong></Typography>
          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>Chat sessions are charged per interaction</ListItem>
            <ListItem sx={{ display: 'list-item' }}>A minimum account balance is required to initiate chat usage</ListItem>
            <ListItem sx={{ display: 'list-item' }}>If your balance is below the minimum, the chat feature will be disabled until funds are topped up</ListItem>
          </List>
          <Typography paragraph><strong>6.4 Payment Terms</strong></Typography>
          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>All fees are billed in USD and collected automatically via your linked payment method</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Monthly subscription fees are non-refundable</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Usage charges are deducted at the point of interaction</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Failed payments will be retried automatically within a limited window</ListItem>
          </List>
          <Typography paragraph><strong>6.5 Access Restrictions</strong></Typography>
          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>Non-payment of the monthly subscription fee results in full platform lockout</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Insufficient balance disables chat usage</ListItem>
          </List>
          <Typography paragraph><strong>6.6 Cancellation & Refunds</strong></Typography>
          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>Subscription can be canceled anytime; no refunds issued for current billing period</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Positive remaining balances refunded upon cancellation</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Continued access until the end of billing cycle post-cancellation</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Upon cancellation, you will retain access until the end of your subscription term</ListItem>
          </List>
        </Section>

        <Section title="7. Intellectual Property">
          <Typography paragraph>
            All intellectual property rights in the Services and any related content (excluding user-provided content) remain with Diginnovain. You may not copy, modify, distribute, or reverse-engineer any part of the Services without our express written consent.
          </Typography>
        </Section>

        <Section title="8. Data & Privacy">
          <Typography paragraph>
            Your use of the Services is subject to our Privacy Policy, which explains how we collect, use, and protect your data.
            You retain ownership of your data (“Customer Data”) but grant us a non-exclusive, worldwide license to process it solely to deliver, improve, and analyze the Services. We may use aggregated and anonymized data for analytics, insights, and service optimization.
          </Typography>
        </Section>

        <Section title="9. Security">
          <Typography paragraph>
            We implement commercially reasonable security measures. Unfortunately, the transmission of information via the Internet is not completely secure. We cannot guarantee the security of your information transmitted to our Services. Any transmission of information is at your own risk. We are not responsible for circumvention of any privacy settings or security measures contained in the Services.
          </Typography>
        </Section>

        <Section title="10. Suspension and Termination">
          <Typography paragraph>
            We reserve the right to suspend or terminate your account at our discretion if you violate these Terms, fail to pay applicable fees, or misuse the Services. We may also delete any associated data after a grace period.
          </Typography>
        </Section>

        <Section title="11. Disclaimers">
          <Typography paragraph>
            THE SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE” WITHOUT WARRANTIES OF ANY KIND. DIGINNOVAIN DISCLAIMS ALL IMPLIED WARRANTIES, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT GUARANTEE THAT THE SERVICES WILL BE ERROR-FREE OR UNINTERRUPTED.
          </Typography>
        </Section>

        <Section title="12. Limitation of Liability">
          <Typography paragraph>
            TO THE MAXIMUM EXTENT PERMITTED BY LAW:
          </Typography>
          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>DIGINNOVAIN’S TOTAL LIABILITY FOR CLAIMS UNDER THESE TERMS</ListItem>
            <ListItem sx={{ display: 'list-item' }}>WE ARE NOT LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES, INCLUDING LOSS OF DATA, BUSINESS INTERRUPTION, OR LOST PROFITS</ListItem>
          </List>
        </Section>

        <Section title="13. Indemnification">
          <Typography paragraph>
            You agree to defend, indemnify, and hold harmless Diginnovain and its affiliates, officers, and employees from any claims, losses, or damages arising from your use of the Services, violation of these Terms, or infringement of third-party rights.
          </Typography>
        </Section>

        <Section title="14. Governing Law">
          <Typography paragraph>
            These Terms are governed by the laws of the State of Delaware, USA, without regard to conflict of law rules. Any disputes shall be resolved in the courts of New Castle County, Delaware, unless otherwise required by applicable law.
          </Typography>
        </Section>

        <Section title="15. Severability">
          <Typography paragraph>
            These Terms of Service will be severable. In the event that any provision is determined to be unenforceable or invalid, that provision will nonetheless be enforced to the fullest extent permitted by applicable law, and that determination will not affect the validity and enforceability of any other remaining provisions of these Terms of Service.
          </Typography>
        </Section>

        <Section title="16. Entire Agreement">
          <Typography paragraph>
            These Terms, along with our Privacy Policy and any applicable Order Forms, constitute the entire agreement between you and Diginnovain regarding the Services.
          </Typography>
        </Section>

        <Section title="17. Contact Us">
          <Typography paragraph>
            If you have questions about these Terms, please contact:
          </Typography>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            Diginnovain LLC
          </Typography>
          <Box display="flex" alignItems="center" mb={1}>
            <Email sx={{ mr: 1, color: 'primary.main' }} />
            <Typography component="span">
              <strong>Email:</strong> <Link href="mailto:hello@diginnovainllc.com">hello@diginnovainllc.com</Link>
            </Typography>
          </Box>
          <Box display="flex" alignItems="center">
            <Language sx={{ mr: 1, color: 'primary.main' }} />
            <Typography component="span">
              <strong>Website:</strong> <Link href="https://www.diginnovain.com" target="_blank">https://www.diginnovain.com</Link>
            </Typography>
          </Box>
        </Section>
      </Container>
  )
}