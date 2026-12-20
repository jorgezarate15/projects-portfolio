import { useCallback, useEffect, useRef, useState } from 'react';

export default function useMobileMenu(isMobile) {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const navigationRef = useRef(null);
  const focusFrameRef = useRef(null);
  const focusFirstLinkRef = useRef(false);

  const focusElement = useCallback((getElement) => {
    if (focusFrameRef.current !== null) {
      cancelAnimationFrame(focusFrameRef.current);
    }

    focusFrameRef.current = requestAnimationFrame(() => {
      focusFrameRef.current = null;
      getElement()?.focus({ preventScroll: true });
    });
  }, []);

  const focusToggle = useCallback(
    () => focusElement(() => toggleRef.current),
    [focusElement],
  );

  const closeMenu = useCallback(
    ({ restoreFocus = false } = {}) => {
      setIsOpen(false);

      if (restoreFocus) {
        focusToggle();
      }
    },
    [focusToggle],
  );

  const toggleMenu = useCallback((event) => {
    const openedByKeyboard = event.detail === 0;

    setIsOpen((current) => {
      if (!current) {
        focusFirstLinkRef.current = openedByKeyboard;
      }

      return !current;
    });
  }, []);

  const closeAfterNavigation = useCallback(
    (event) => {
      setIsOpen(false);

      const href = event?.currentTarget?.getAttribute('href') ?? '';
      const target =
        href.startsWith('#') && href.length > 1
          ? document.getElementById(href.slice(1))
          : null;

      focusElement(() => target ?? toggleRef.current);
    },
    [focusElement],
  );

  useEffect(() => {
    if (!isMobile) {
      setIsOpen(false);
    }
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile || !isOpen) {
      return undefined;
    }

    if (focusFirstLinkRef.current) {
      focusFirstLinkRef.current = false;
      navigationRef.current?.querySelector('a')?.focus({ preventScroll: true });
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu({ restoreFocus: true });
      }
    };

    const handlePointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        closeMenu();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [closeMenu, isMobile, isOpen]);

  useEffect(
    () => () => {
      if (focusFrameRef.current !== null) {
        cancelAnimationFrame(focusFrameRef.current);
      }
    },
    [],
  );

  return {
    closeAfterNavigation,
    closeMenu,
    headerRef,
    isOpen,
    navigationRef,
    toggleMenu,
    toggleRef,
  };
}
