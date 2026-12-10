import { useLayoutEffect, useState } from 'react';

import type { RefObject } from 'react';

/**
 * Picks the largest of `sizes` (ordered largest first) at which the container does not overflow,
 * so content pinned to its bottom always stays inside the graphic. Re-measured whenever `text` changes.
 */
export const useFittingTextSize = <Size extends string>(
	containerRef: RefObject<HTMLElement | null>,
	sizes: readonly Size[],
	text: string,
) => {
	const [fit, setFit] = useState({ text, index: 0 });
	const index = fit.text === text ? fit.index : 0;

	useLayoutEffect(() => {
		const container = containerRef.current;
		if (!container) return;

		const overflows = container.scrollHeight > container.clientHeight;
		const next = overflows ? Math.min(index + 1, sizes.length - 1) : index;

		if (fit.text !== text || next !== index) setFit({ text, index: next });
	}, [containerRef, sizes.length, index, fit.text, text]);

	return sizes[index];
};
