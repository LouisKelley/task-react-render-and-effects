import { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

interface EffectsProps {
    sourceId: string;
}

export function Effects({ sourceId }: EffectsProps) {
    const [message, setMessage] = useState<string | number>(-1);

    useEffect(() => {
        setMessage(-1);

        const callback = (msg: string | number) => {
            setMessage(msg);
        };

        subscribe(sourceId, callback);

        return () => {
            unsubscribe(sourceId, callback);
        };
    }, [sourceId]);

    return (
        <div>
            {sourceId}: {message}
        </div>
    );
}
