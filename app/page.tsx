'use client';

import { Header } from '@/components/layout/header';
import { CertificateVerifier } from '@/features/admin/verify-cetificate/components';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Zap, Lock, Blocks, Sparkles } from 'lucide-react';
import { useI18n } from '@/hooks/useI18n';

export default function Home() {
  const { t } = useI18n();

  const features = [
    {
      icon: ShieldCheck,
      label: t('verifyCertificate:featureTrusted'),
    },
    {
      icon: Zap,
      label: t('verifyCertificate:featureInstant'),
    },
    {
      icon: Lock,
      label: t('verifyCertificate:featureSecure'),
    },
    {
      icon: Blocks,
      label: t('verifyCertificate:featureBlockchain'),
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-background via-background to-muted/30">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 px-4">
          {/* Decorative gradient blobs */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-sidebar-active/10 blur-3xl" />
            <div className="absolute -top-16 right-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />
          </div>

          <div className="container mx-auto max-w-5xl relative">
            <div className="text-center space-y-6">
              <Badge
                variant="secondary"
                className="mx-auto inline-flex items-center gap-1.5 px-3 py-1 text-sm font-medium"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {t('verifyCertificate:heroBadge')}
              </Badge>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                {t('verifyCertificate:heroTitle')}
                <br />
                <span className="bg-gradient-to-r from-sidebar-active via-blue-600 to-purple-600 bg-clip-text text-transparent">
                  {t('verifyCertificate:heroTitleHighlight')}
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                {t('verifyCertificate:heroDescription')}
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div
                      key={feature.label}
                      className="inline-flex items-center gap-2 rounded-full border bg-card/60 backdrop-blur px-4 py-2 text-sm font-medium shadow-sm"
                    >
                      <Icon className="h-4 w-4 text-sidebar-active" />
                      <span>{feature.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Verifier Section */}
        <section className="py-8 px-4 pb-20">
          <div className="container mx-auto max-w-4xl">
            <CertificateVerifier />
          </div>
        </section>
      </main>
    </div>
  );
}