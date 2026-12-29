import '../index.css';
import '../App.css';
import '../home.css';
import AppShell from '../components/AppShell';
import StructuredData from '../components/StructuredData';
import { buildPersonSchema, buildServiceSchema, siteMetadata } from '../lib/seo';

export const metadata = siteMetadata;

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#18181b',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StructuredData data={buildPersonSchema()} id="person-jsonld" />
        <StructuredData data={buildServiceSchema()} id="service-jsonld" />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}