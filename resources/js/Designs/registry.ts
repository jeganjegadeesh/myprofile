import type React from 'react';
import { DesignAView, type DesignViewProps } from '@/Designs/DesignA/DesignAView';
import { DesignBView } from '@/Designs/DesignB/DesignBView';

export const DESIGN_REGISTRY: Record<string, React.FC<DesignViewProps>> = {
    design_a: DesignAView,
    design_b: DesignBView,
};

export function resolveDesignComponent(key?: string | null): React.FC<DesignViewProps> {
    if (key && DESIGN_REGISTRY[key]) {
        return DESIGN_REGISTRY[key];
    }
    return DesignAView;
}
