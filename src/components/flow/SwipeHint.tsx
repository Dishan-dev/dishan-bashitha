import { ChevronsLeft, ChevronsRight } from "lucide-react";
import styles from "./Flow.module.css";

/** Phones: says that the cards below move sideways. It stays until the last card has been seen (see useSwipeRow). */
export function SwipeHint({ count, noun }: { count: number; noun: string }) {
  if (count < 2) return null;
  return (
    <p data-swipe-hint className={styles.swipeHint} aria-hidden="true">
      <ChevronsLeft size={16} /><span>Swipe to see all {count} {noun}</span><ChevronsRight size={16} />
    </p>
  );
}

/** Phones: one dot per card, the current one stretched. */
export function SwipeDots({ count }: { count: number }) {
  if (count < 2) return null;
  return <div className={styles.swipeDots} aria-hidden="true">{Array.from({ length: count }, (_, index) => <i key={index} data-swipe-dot data-current={index === 0 ? "" : undefined} />)}</div>;
}
