"use client"
import React, {ReactNode} from "react"
import {
    Container,
    Typography,
    Box,
    Link,
    List,
    ListItem,
    Divider,
    TableCell,
    TableHead,
    Paper,
    TableRow, TableBody, Table, TableContainer
} from "@mui/material"
import {Email, Language} from "@mui/icons-material";

interface ISection {
    title: string;
    children: ReactNode;
}

const Section = ({ title, children }: ISection) => (
    <Box mb={6}>
        <Typography
            variant="h5"
            fontWeight="bold"
            sx={{ mb: 2 }}
        >
            {title}
        </Typography>
        {children}
    </Box>
)

export default function Page() {
    return (
        <Container sx={{py: 9}}>
            <Box textAlign="center" mb={4}>
                <Typography variant="h3" fontWeight="bold" gutterBottom>
                    Privacy Policy
                </Typography>
                <Typography variant="subtitle1" color="text.secondary">
                    Last updated: May 1st, 2025
                </Typography>
            </Box>

            <Typography paragraph>
                <strong>Diginnovain LLC</strong> (<strong>“Diginnovain,” “we,” “us,” or “our”</strong>) is committed to safeguarding your personal data and respecting your privacy rights. This Privacy Policy outlines how we collect, use, disclose, transfer, and safeguard your information when you interact with our website{' '}
                <Link href="https://www.diginnovain.com" target="_blank"
                      rel="noopener">https://www.diginnovain.com</Link> and our related services, including tools, software, APIs, extensions, and platforms (collectively, the <strong>“Services”</strong>).
            </Typography>
            <Typography paragraph>
                By accessing or using our Services, you acknowledge and agree to the practices described in this Privacy Policy.
                We encourage you to read this Privacy Policy carefully. If you do not agree with our practices, please do not use our Services.
            </Typography>

            <Divider sx={{ my: 6 }} />

            <Section title="1. Scope and Applicability">
                <Typography paragraph fontWeight="bold">
                    This Privacy Policy applies to personal data collected:
                </Typography>

                <List sx={{ listStyleType: 'disc', pl: 4 }}>
                    <ListItem sx={{ display: 'list-item' }}>
                        When you visit, use, or interact with our website or Services;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        When you contact us or request support;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        When you apply for a role or engage with us in a business context.
                    </ListItem>
                </List>

                <Typography paragraph>
                    This Policy does <strong>not</strong> cover third-party websites or applications accessed through links from our Services. Please review their respective privacy policies.
                </Typography>
            </Section>

            <Section title="2. Legal Bases for Processing">
                <Typography paragraph fontWeight="bold">
                    We process your personal data under the following legal bases:
                </Typography>

                <List sx={{ listStyleType: 'disc', pl: 4 }}>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Consent</strong> – where you have given clear permission;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Contractual necessity</strong> – to fulfill a contract or take steps before entering a contract;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Legitimate interests</strong> – for business or operational purposes that do not override your rights;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Legal obligations</strong> – where processing is required by law.
                    </ListItem>
                </List>
            </Section>

            <Section title="3. Data We Collect">
                <Typography variant="subtitle1" fontWeight="bold">A. Data You Provide</Typography>
                <TableContainer component={Paper} sx={{my: 3}}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell><strong>Category</strong></TableCell>
                                <TableCell><strong>Examples</strong></TableCell>
                                <TableCell><strong>Purpose</strong></TableCell>
                                <TableCell><strong>Legal Basis</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow>
                                <TableCell>Account Data</TableCell>
                                <TableCell>Name, email, password</TableCell>
                                <TableCell>Create and manage user accounts</TableCell>
                                <TableCell>Contractual necessity</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Communication Data</TableCell>
                                <TableCell>Contact forms, messages</TableCell>
                                <TableCell>Respond to inquiries and support requests</TableCell>
                                <TableCell>Legitimate interest</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Recruitment Data</TableCell>
                                <TableCell>CV, job preferences, contact info</TableCell>
                                <TableCell>Evaluate applications and recruit talent</TableCell>
                                <TableCell>Legitimate interest</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Marketing Data</TableCell>
                                <TableCell>Email preferences, subscriptions</TableCell>
                                <TableCell>Deliver newsletters and updates</TableCell>
                                <TableCell>Consent</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
                <Typography variant="subtitle1" fontWeight="bold">B. Data Collected Automatically</Typography>
                <TableContainer component={Paper} sx={{my: 3}}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell><strong>Category</strong></TableCell>
                                <TableCell><strong>Examples</strong></TableCell>
                                <TableCell><strong>Purpose</strong></TableCell>
                                <TableCell><strong>Legal Basis</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow>
                                <TableCell>Technical Data</TableCell>
                                <TableCell>IP address, device ID, browser type</TableCell>
                                <TableCell>Secure, maintain, and improve Services</TableCell>
                                <TableCell>Legitimate interest / Consent</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Usage Data</TableCell>
                                <TableCell>Page views, time on site, clicks</TableCell>
                                <TableCell>Analyze and optimize user experience</TableCell>
                                <TableCell>Legitimate interest / Consent</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
                <Typography variant="subtitle1" fontWeight="bold" sx={{ mt: 4 }}>
                    C. Data from Third Parties
                </Typography>

                <Typography paragraph>
                    We may receive limited information from:
                </Typography>

                <List sx={{ listStyleType: 'disc', pl: 4 }}>
                    <ListItem sx={{ display: 'list-item' }}>
                        Recruitment platforms (e.g., <em>Recruiterflow</em>);
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        Analytics or advertising partners;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        CRM and support platforms.
                    </ListItem>
                </List>
            </Section>

            <Section title="4. How We Use Personal Data">
                    <Typography paragraph fontWeight="bold">
                        We use your information to:
                    </Typography>

                    <List sx={{ listStyleType: 'disc', pl: 4 }}>
                        <ListItem sx={{ display: 'list-item' }}>
                            Operate, maintain, and improve the Services;
                        </ListItem>
                        <ListItem sx={{ display: 'list-item' }}>
                            Provide customer support and respond to inquiries;
                        </ListItem>
                        <ListItem sx={{ display: 'list-item' }}>
                            Communicate regarding updates, offers, and changes;
                        </ListItem>
                        <ListItem sx={{ display: 'list-item' }}>
                            Evaluate applications and conduct interviews;
                        </ListItem>
                        <ListItem sx={{ display: 'list-item' }}>
                            Comply with regulatory or legal obligations;
                        </ListItem>
                        <ListItem sx={{ display: 'list-item' }}>
                            Detect, prevent, and investigate fraud or security threats.
                        </ListItem>
                    </List>

                    <Typography mt={2}>
                        We do <strong>not</strong> sell or lease your personal data to third parties.
                    </Typography>
            </Section>

            <Section title="5. Sharing of Data">
                <Typography paragraph fontWeight="bold">
                    We share personal data only where necessary and with:
                </Typography>

                <List sx={{ listStyleType: 'disc', pl: 4 }}>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Service providers and processors</strong> (e.g., hosting, analytics, support);
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Advisors or legal entities</strong> when required by law;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Business partners</strong> for co-developed or integrated offerings;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Corporate successors</strong> in the context of mergers, acquisitions, or restructures.
                    </ListItem>
                </List>

                <Typography paragraph>
                    All third parties are contractually required to protect your data and adhere to data protection laws.
                </Typography>
            </Section>

            <Section title="6. International Data Transfers">
                <Typography paragraph fontWeight="bold">
                    Your data may be transferred to and processed in countries outside your jurisdiction, including the <strong>United States</strong>, the <strong>European Economic Area (EEA)</strong>, and other locations where we or our partners operate.
                </Typography>

                <Typography paragraph>
                    To ensure adequate protection of your data, we rely on:
                </Typography>

                <List sx={{ listStyleType: 'disc', pl: 4 }}>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Standard Contractual Clauses (SCCs)</strong> approved by the European Commission;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Data Processing Agreements (DPAs)</strong> with strict confidentiality and security terms;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Additional technical and organizational safeguards</strong>.
                    </ListItem>
                </List>
            </Section>

            <Section title="7. Data Retention">
                <Typography paragraph fontWeight="bold">
                    We retain personal data:
                </Typography>

                <List sx={{ listStyleType: 'disc', pl: 4 }}>
                    <ListItem sx={{ display: 'list-item' }}>
                        Only for as long as necessary to fulfill the purposes outlined in this Policy;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        In accordance with applicable laws and contractual obligations.
                    </ListItem>
                </List>

                <Typography paragraph>
                    Data no longer required is securely deleted or anonymized.
                </Typography>
            </Section>

            <Section title="8. Data Security">
                <Typography paragraph fontWeight="bold">
                    We employ industry-standard security practices to protect your information, including:
                </Typography>

                <List sx={{ listStyleType: 'disc', pl: 4 }}>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>SSL/TLS encryption</strong> for all data in transit;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Access controls</strong> and role-based restrictions;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Regular vulnerability assessments</strong> and audits;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Encrypted databases and backups</strong>.
                    </ListItem>
                </List>

                <Typography paragraph>
                    Despite these measures, no system can be completely secure. Please notify us of any suspected data breach.
                </Typography>
            </Section>

            <Section title="9. Your Rights">
                <Typography paragraph fontWeight="bold">
                    Depending on your jurisdiction, you may have the right to:
                </Typography>

                <List sx={{ listStyleType: 'disc', pl: 4 }}>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Access</strong> the personal data we hold about you;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Correct</strong> inaccurate or incomplete data;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Delete</strong> your data (“right to be forgotten”);
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Restrict or object</strong> to processing;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Withdraw consent</strong> at any time;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Data portability</strong>;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        <strong>Lodge a complaint</strong> with your local data protection authority.
                    </ListItem>
                </List>

                <Typography paragraph>
                    To exercise your rights, please contact us at <strong><Link href="mailto:hello@diginnovainllc.com">hello@diginnovainllc.com</Link></strong>. We will respond within the timeframes required by law.
                </Typography>
            </Section>

            <Section title="10. Cookies and Tracking Technologies">
                <Typography paragraph fontWeight="bold">
                    We use cookies and similar technologies to:
                </Typography>

                <List sx={{ listStyleType: 'disc', pl: 4 }}>
                    <ListItem sx={{ display: 'list-item' }}>
                        Remember preferences;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        Analyze usage;
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                        Improve website performance.
                    </ListItem>
                </List>
            </Section>

            <Section title="11. Children’s Privacy">
                <Typography paragraph>
                    Our Services are <strong>not directed to children under the age of 14</strong>. We do not knowingly collect or process personal data from minors. If we become aware that we have collected such data, we will take steps to delete it promptly.
                </Typography>
            </Section>

            <Section title="12. Changes to This Policy">
                <Typography paragraph>
                    We may update this Privacy Policy periodically to reflect legal, technical, or operational changes. When we do, we will revise the <strong>“Effective Date”</strong> and, where required, notify you via email or through our Services.
                </Typography>

                <Typography paragraph>
                    We encourage you to review this Policy regularly.
                </Typography>
            </Section>

            <Section title="13. Contact Us">
                <Typography paragraph>
                    If you have questions, concerns, or requests related to this Privacy Policy or your personal data, please contact:
                </Typography>

                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                    Privacy Officer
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