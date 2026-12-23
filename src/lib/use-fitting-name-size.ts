import { useLayoutEffect, useState } from 'react';

import type { RefObject } from 'react';

const NAME_SIZES = ['text-3xl', 'text-2xl', 'text-xl'] as const;

/**
 * Picks the largest name size at which the text column does not overflow,
 * so the date line always stays inside the graphic. Re-measured whenever the text changes.
 */
export const useFittingNameSize = (
	columnRef: RefObject<HTMLDivElement | null>,
	text: string,
) => {
	const [fit, setFit] = useState({ text, index: 0 });
	const index = fit.text === text ? fit.index : 0;

	useLayoutEffect(() => {
		const column = columnRef.current;
		if (!column) return;

		const overflows = column.scrollHeight > column.clientHeight;
		const next = overflows ? Math.min(index + 1, NAME_SIZES.length - 1) : index;

		if (fit.text !== text || next !== index) setFit({ text, index: next });
	}, [columnRef, index, fit.text, text]);

	return NAME_SIZES[index];
};
