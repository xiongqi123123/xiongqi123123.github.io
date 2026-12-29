import { Star } from 'lucide-react';
import { useMessages } from '@/lib/i18n/useMessages';

/** GitHub stars, refreshed on every deploy by scripts/update-stars.mjs. */
export default function Stars({ count }: { count?: number }) {
    const messages = useMessages();

    if (typeof count !== 'number') return null;
    return (
        // Pulled out by the margin inside the icon, so its ink starts on the text's left edge.
        <span className="-ml-px flex items-center gap-1.5" title={messages.projects.stars}>
            <Star className="size-4" aria-hidden="true" />
            {count.toLocaleString()}
        </span>
    );
}
