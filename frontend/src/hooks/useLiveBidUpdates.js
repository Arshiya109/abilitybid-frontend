import { useEffect } from 'react';
import { getSocket, ensureSocketConnected } from '../services/socket';

/**
 * Keeps artwork list state in sync with real-time bids and auction closures.
 */
export function useLiveBidUpdates(setArtworks) {
  useEffect(() => {
    let active = true;

    const onBidUpdate = (payload) => {
      setArtworks((prev) =>
        prev.map((a) =>
          String(a._id) === String(payload.artworkId)
            ? {
                ...a,
                currentBid: payload.bidAmount,
                bidCount: (a.bidCount || 0) + 1
              }
            : a
        )
      );
    };

    const onAuctionEnded = (payload) => {
      setArtworks((prev) =>
        prev.map((a) =>
          String(a._id) === String(payload.artworkId)
            ? {
                ...a,
                status: payload.status,
                currentBid: payload.currentBid ?? a.currentBid
              }
            : a
        )
      );
    };

    const setup = async () => {
      await ensureSocketConnected();
      if (!active) return;
      const socket = getSocket();
      socket.on('bid:update', onBidUpdate);
      socket.on('auction:ended', onAuctionEnded);
    };

    setup();

    return () => {
      active = false;
      const socket = getSocket();
      socket.off('bid:update', onBidUpdate);
      socket.off('auction:ended', onAuctionEnded);
    };
  }, [setArtworks]);
}
