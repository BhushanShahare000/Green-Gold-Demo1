'use client';
import { card } from '../ui';

// Keep store errors private and let staff retry the failed route.
export default function SectionError({ reset }: { reset: () => void }) {
  return (
    <div role="alert" className={card + ' m-6 p-6'}>
      Could not load store data.{' '}
      <button className="underline" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
