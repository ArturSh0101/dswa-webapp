"use client"

import React from 'react';
import {
    Container,
    Grid,
    Card,
    CardContent,
    Typography,
    Box,
    Divider,
    Alert,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Button,
    Paper,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const PricingPage = () => {
    return (
        <Box sx={{ backgroundColor: "#1b1f2e", py: 8 }}>
            <Container maxWidth="lg">
                {/* Hero Section */}
                <Box textAlign="center" mb={8}>
                    <Typography variant="h2" fontWeight="bold" gutterBottom color="#cce5ff">
                        Pricing
                    </Typography>
                    <Typography variant="h6" color="text.secondary" color="#cce5ff">
                        Hybrid pricing model, cancel anytime.
                    </Typography>
                </Box>

                {/* Pricing Cards */}
                <Grid container spacing={4} justifyContent="center">
                    <Grid item xs={12} md={6}>
                        <Card
                            elevation={1}
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                backgroundColor: '#262b3d'
                            }}
                        >
                            <CardContent>
                                <Typography variant="h5" fontWeight="bold" gutterBottom color={"#cce5ff"}>
                                    Fixed Monthly Subscription
                                </Typography>
                                <Typography variant="h3" fontWeight="bold" color="primary" gutterBottom>
                                    $45<span style={{ fontSize: '1rem' }}>/mo</span>
                                </Typography>
                                <Typography color="text.secondary" gutterBottom color={"#cce5ff"}>
                                    Access all core features with a flat monthly fee.
                                </Typography>
                                <Divider sx={{ my: 2 }} color={"#cce5ff"}/>
                                <ul style={{ paddingLeft: '1.2rem' }}>
                                    <li><Typography color={"#cce5ff"}>Full feature access</Typography></li>
                                    <li><Typography color={"#cce5ff"}>No surprises or hidden fees</Typography></li>
                                    <li><Typography color={"#cce5ff"}>Auto-renews monthly</Typography></li>
                                </ul>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Card
                            elevation={1}
                            sx={{
                                p: 3,
                                borderRadius: 3,
                                backgroundColor: '#262b3d'
                            }}
                        >
                            <CardContent>
                                <Typography variant="h5" fontWeight="bold" gutterBottom color={"#cce5ff"}>
                                    Chat Usage Costs
                                </Typography>
                                <Typography variant="h3" fontWeight="bold" color="primary" gutterBottom>
                                    Pay-As-You-Go
                                </Typography>
                                <Typography color="text.secondary" gutterBottom color={"#cce5ff"}>
                                    Only pay for what you use.
                                </Typography>
                                <Divider sx={{ my: 2 }} color={"#cce5ff"}/>
                                <ul style={{ paddingLeft: '1.2rem' }}>
                                    <li><Typography color={"#cce5ff"}>Input: $0.039 / 1k tokens</Typography></li>
                                    <li><Typography color={"#cce5ff"}>Output: $0.078 / 1k tokens</Typography></li>
                                    <li><Typography color={"#cce5ff"}>Chat disabled if balance is $0</Typography></li>
                                </ul>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Info Section */}
                <Box mt={8}>
                    <Paper elevation={0} sx={{ p: 4, backgroundColor: '#262b3d', borderRadius: 3 }}>
                        <Typography variant="h5" fontWeight="bold" gutterBottom color={"#cce5ff"}>
                            1. Fixed Monthly Subscription Fee
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <ul style={{ paddingLeft: '1.2rem' }}>
                            <li><Typography color={"#cce5ff"}>Monthly Fee: Automatically charged $45 monthly to access core features.</Typography></li>
                            <li><Typography color={"#cce5ff"}>Service Interruption: Insufficient balance results in temporary suspension until payment is received.</Typography></li>
                            <li><Typography color={"#cce5ff"}>Payment Requirements: Ensure sufficient funds to prevent interruptions.</Typography></li>
                            <li><Typography color={"#cce5ff"}>Non-refundable: Monthly fee is non-refundable regardless of usage.</Typography></li>
                        </ul>
                    </Paper>
                </Box>

                <Box mt={6}>
                    <Paper elevation={0} sx={{ p: 4, backgroundColor: '#262b3d', borderRadius: 3 }}>
                        <Typography variant="h5" fontWeight="bold" gutterBottom color={"#cce5ff"}>
                            2. Variable Cost for Chat Usage
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <ul style={{ paddingLeft: '1.2rem' }}>
                            <li><Typography color={"#cce5ff"}>Chat services incur charges per interaction.</Typography></li>
                            <li><Typography color={"#cce5ff"}>Input cost per 1k tokens: $0.039</Typography></li>
                            <li><Typography color={"#cce5ff"}>Output cost per 1k tokens: $0.078</Typography></li>
                            <li><Typography color={"#cce5ff"}>Positive balance required for chat; chat access suspends when balance reaches or drops below $0.</Typography></li>
                        </ul>
                    </Paper>
                </Box>

                <Box mt={6}>
                    <Paper elevation={0} sx={{ p: 4, backgroundColor: '#262b3d', borderRadius: 3 }}>
                        <Typography variant="h5" fontWeight="bold" gutterBottom color={"#cce5ff"}>
                            3. Payment & Billing
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <ul style={{ paddingLeft: '1.2rem' }}>
                            <li><Typography color={"#cce5ff"}>3-Day Free Trial available to new users; subscription required thereafter.</Typography></li>
                            <li><Typography color={"#cce5ff"}>Automatic deduction from linked payment method.</Typography></li>
                            <li><Typography color={"#cce5ff"}>Chat charges are immediately deducted per interaction.</Typography></li>
                            <li><Typography color={"#cce5ff"}>Subscription fee non-refundable.</Typography></li>
                        </ul>
                    </Paper>
                </Box>

                <Box mt={6}>
                    <Paper elevation={0} sx={{ p: 4, backgroundColor: '#262b3d', borderRadius: 3 }}>
                        <Typography variant="h5" fontWeight="bold" gutterBottom color={"#cce5ff"}>
                            4. Service Restrictions & Access
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <ul style={{ paddingLeft: '1.2rem' }}>
                            <li><Typography color={"#cce5ff"}>Account suspended if monthly fee unpaid; chat unavailable without sufficient positive balance.</Typography></li>
                            <li><Typography color={"#cce5ff"}>Partial access available with paid subscription, but insufficient balance for chat.</Typography></li>
                        </ul>
                    </Paper>
                </Box>

                <Box mt={6}>
                    <Paper elevation={0} sx={{ p: 4, backgroundColor: '#262b3d', borderRadius: 3 }}>
                        <Typography variant="h5" fontWeight="bold" gutterBottom color={"#cce5ff"}>
                            5. Refund & Cancellation Policy
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        <ul style={{ paddingLeft: '1.2rem' }}>
                            <li><Typography color={"#cce5ff"}>Subscription can be canceled anytime; no refunds issued for current billing period.</Typography></li>
                            <li><Typography color={"#cce5ff"}>Positive remaining balances refunded upon cancellation.</Typography></li>
                            <li><Typography color={"#cce5ff"}>Continued access until the end of billing cycle post-cancellation.</Typography></li>
                        </ul>
                    </Paper>
                </Box>


                {/* FAQ */}
                <Box mt={8}>
                    <Typography variant="h5" fontWeight="bold" gutterBottom color={"#cce5ff"}>
                        Frequently Asked Questions
                    </Typography>
                    <Divider sx={{ mb: 2 }} />

                    <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                            <Typography fontWeight="bold">What happens if I run out of balance?</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <Typography>
                                Chat functionality will be paused until you recharge your account.
                            </Typography>
                        </AccordionDetails>
                    </Accordion>

                    <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                            <Typography fontWeight="bold">Can I cancel my subscription anytime?</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <Typography>
                                Yes. You can cancel at any time, and you'll retain access until the billing cycle ends.
                            </Typography>
                        </AccordionDetails>
                    </Accordion>
                </Box>

                {/* Alert Notice */}
                <Alert severity="warning" sx={{ mt: 6, borderRadius: 2 }}>
                    <Typography variant="body1" fontWeight="bold">Important:</Typography>
                    <Typography variant="body2">
                        By using our service, you agree to the pricing terms above. Please ensure your account is funded to avoid service interruptions.
                    </Typography>
                </Alert>
                
            </Container>
        </Box>
    );
};

export default PricingPage;