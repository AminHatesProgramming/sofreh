import { fa } from "@sofreh/i18n";
import { useEffect, useState } from 'react';
export function OfflineBadge() {
    const [online, setOnline] = useState(navigator.onLine);
    useEffect(() => {
        const update = () => setOnline(navigator.onLine);
        window.addEventListener('online', update);
        window.addEventListener('offline', update);
        return () => { window.removeEventListener('online', update); window.removeEventListener('offline', update); };
    }, []);
    if (online)
        return null;
    return <div className="mx-auto mb-3 w-fit rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900" role="status">{fa.personalGenerated.offlinebadge_11}</div>;
}
