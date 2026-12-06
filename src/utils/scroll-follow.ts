/** How close to the bottom (px) counts as "at the bottom" for following new output. */
export const FOLLOW_THRESHOLD = 35;

/** Where a scroll container is: scrollTop, scrollHeight and clientHeight. */
export interface ScrollState {
	top: number;
	height: number;
	client: number;
}

/**
 * Whether the chat should keep following new output after a scroll event.
 *
 * Only the user stops following. The wheel, touch and keys stop it as they
 * happen (see MessageList); here, dragging the scrollbar up does, however
 * small the step: otherwise a slow drag stays within the threshold and the
 * next streamed chunk snaps the view back down. The position falling for any
 * other reason (the input box shrinking after a send, an item re-measuring)
 * isn't the user leaving the bottom, so following carries on. Once stopped,
 * following picks up again whenever the view is back near the bottom.
 */
export function shouldFollow(
	following: boolean,
	previous: ScrollState | null,
	current: ScrollState,
	dragging: boolean,
): boolean {
	if (dragging && previous !== null && current.top < previous.top - 1) {
		return false;
	}
	if (following) return true;
	return current.top + current.client >= current.height - FOLLOW_THRESHOLD;
}
