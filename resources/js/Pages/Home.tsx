import React from 'react';
import { resolveDesignComponent } from '@/Designs/registry';
import type { PublicPortfolioPayload } from '@/Types/portfolio';

interface HomeProps {
    portfolio: PublicPortfolioPayload;
}

export default function Home({ portfolio }: HomeProps) {
    const DesignComponent = resolveDesignComponent(portfolio.settings.design_template);
    return <DesignComponent portfolio={portfolio} />;
}
