import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Menu from "@/components/features/Menu";
import React from "react";
const fs = require('fs')
const inter = Inter({ subsets: ['latin'] })

// export const metadata: Metadata = {
//     title: 'Diginnovain',
//     description: 'Diginnovain',
// }

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
        <head>
            <title>Diginnovain - Extract, Scrape and Structure Web Data</title>
            <meta name="description" content='Diginnovain'/>
            <meta httpEquiv="X-UA-Compatible" content="IE=edge"/>
            <meta name="viewport" content="width=device-width,initial-scale=1"/>
            <meta name="application-name" content="diginnovain.com"/>
            <meta name="robots" content="index, follow"/>
            <meta name="keywords" content="scraping tool, web scraping tool, scraping table, extracting tables, extract data from website, website scraping, extracting web tables,
             extract table, extract table data, extract web table, extract website,
             extract text, extract website text, scrape table, scrape table data, scrape web table, scrape website,
             scrape website text, website scrapping tool"/>
            <meta name="title" content="Extract, Scrape and Structure Web Data Through Automation"/>
            <meta name="description"
                  content="Extract and structure web tabular or text data via AI automation providing important data insights."/>
            <meta name="application-name" content="Diginnovain - Extract, Scrape Web Data, Structure Web Data"/>
            <meta name="url" content="https://diginnovain.com"/>
        </head>
        <body>
        <Menu />
        <main>{children}</main>
        {/*footer here */}
        </body>
        </html>
    )
}
