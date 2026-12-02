import { useEffect, useRef, useState } from 'react';
import { resolveMediaSrc } from '../cms/cmsStore';

export default function CustomCursor({ cursorImage, mediaMap }) {
  const cursorRef = useRef(null);
  const posRef = useRef({ x: -200, y: -200 });
  const rafRef = useRef(null);

  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isImageReady, setIsImageReady] = useState(false);

  const rawKey = cursorImage || 'puntero-custom.png';
  const resolved = resolveMediaSrc(rawKey, mediaMap);
  const isDefaultPublic =
    !resolved.startsWith('data:') &&
    (rawKey === 'puntero-custom.png' || rawKey === '/puntero-custom.png');

  const imgSrc = isDefaultPublic
    ? '/puntero-custom-hd.png?v=20261202b'
    : resolved.startsWith('/')
    ? `${resolved}?v=20261202b`
    : resolved;

  useEffect(() => {
    setIsImageReady(false);
  }, [imgSrc]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(any-pointer: fine)');
    const updatePointer = () => setIsFinePointer(mq.matches);
    updatePointer();

    mq.addEventListener?.('change', updatePointer);
    return () => mq.removeEventListener?.('change', updatePointer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isFinePointer && isVisible && isImageReady) {
      root.classList.add('has-custom-pointer');
    } else {
      root.classList.remove('has-custom-pointer');
    }
    return () => root.classList.remove('has-custom-pointer');
  }, [isFinePointer, isVisible, isImageReady]);

  useEffect(() => {
    if (!isFinePointer) return undefined;

    const updatePosition = () => {
      rafRef.current = null;
      if (cursorRef.current) {
        const { x, y } = posRef.current;
        cursorRef.current.style.transform = `translate3d(${x - 23}px, ${y - 6}px, 0)`;
      }
    };

    const handleMove = (e) => {
      if (e.pointerType === 'touch') {
        setIsVisible(false);
        return;
      }
      posRef.current = { x: e.clientX, y: e.clientY };
      setIsVisible(true);
      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(updatePosition);
      }
    };

    const handleLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isFinePointer]);

  if (!isFinePointer) return null;

  return (
    <img
      ref={cursorRef}
      src={imgSrc}
      alt=""
      aria-hidden="true"
      draggable={false}
      onLoad={() => setIsImageReady(true)}
      onError={() => setIsImageReady(false)}
      className={`fixed top-0 left-0 z-[99999] pointer-events-none select-none w-[46px] h-[106px] object-contain will-change-transform transition-opacity duration-75 ${
        isVisible && isImageReady ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ transform: 'translate3d(-200px, -200px, 0)' }}
    />
  );
}
