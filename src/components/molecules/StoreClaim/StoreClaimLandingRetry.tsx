'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { scheduleStoreClaimLandingRetry } from '@/libs/store-claim/store-claim-navigation';
import { useStoreState } from '@/providers/StoreStateProvider/StoreStateProvider';

export function StoreClaimLandingRetry() {
  const pathname = usePathname();
  const storeState = useStoreState();
  useEffect(() => {
    if (pathname) scheduleStoreClaimLandingRetry(pathname, storeState);
  }, [pathname, storeState]);
  return null;
}
