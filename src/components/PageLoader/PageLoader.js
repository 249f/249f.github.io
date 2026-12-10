import React, { useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import './PageLoader.css';

const MINIMUM_DISPLAY_MS = 450;
const EXIT_TRANSITION_MS = 280;

const PageLoader = () => {
    const { pathname } = useLocation();
    const [progress, setProgress] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isExiting, setIsExiting] = useState(false);
    const isExitingRef = useRef(false);

    useLayoutEffect(() => {
        let isActive = true;
        let completionTimer;
        let exitTimer;
        const startedAt = Date.now();
        const images = new Set();

        setProgress(0);
        setIsLoading(true);
        isExitingRef.current = false;
        setIsExiting(false);

        const finishLoading = () => {
            if (!isActive) return;

            const loadedCount = [...images].filter((image) => image.complete).length;
            const nextProgress = images.size === 0 ? 100 : Math.round((loadedCount / images.size) * 100);
            setProgress(nextProgress);

            if (loadedCount !== images.size) {
                window.clearTimeout(completionTimer);
                completionTimer = undefined;
                return;
            }
            if (completionTimer) return;

            const remainingDisplayTime = Math.max(0, MINIMUM_DISPLAY_MS - (Date.now() - startedAt));
            completionTimer = window.setTimeout(() => {
                if (!isActive) return;
                completionTimer = undefined;
                setProgress(100);
                isExitingRef.current = true;
                setIsExiting(true);
                exitTimer = window.setTimeout(() => {
                    if (isActive) setIsLoading(false);
                }, EXIT_TRANSITION_MS);
            }, remainingDisplayTime);
        };

        const trackImage = (image) => {
            if (images.has(image)) return;

            images.add(image);
            image.addEventListener('load', finishLoading);
            image.addEventListener('error', finishLoading);
        };

        const scanImages = () => {
            document.querySelectorAll('img').forEach(trackImage);
            if ([...images].some((image) => !image.complete) && isExitingRef.current) {
                window.clearTimeout(exitTimer);
                exitTimer = undefined;
                isExitingRef.current = false;
                setIsExiting(false);
            }
            finishLoading();
        };

        const observer = new MutationObserver(scanImages);
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['src', 'srcset'],
        });

        scanImages();

        return () => {
            isActive = false;
            window.clearTimeout(completionTimer);
            window.clearTimeout(exitTimer);
            observer.disconnect();
            images.forEach((image) => {
                image.removeEventListener('load', finishLoading);
                image.removeEventListener('error', finishLoading);
            });
        };
    }, [pathname]);

    if (!isLoading) return null;

    return (
        <div className={`page-loader${isExiting ? ' is-exiting' : ''}`} role="status" aria-live="polite">
            <div className="page-loader-content">
                <div className="page-loader-heading">
                    <span className="page-loader-label">Loading</span>
                    <span className="page-loader-percentage">{progress}%</span>
                </div>
                <div
                    className="page-loader-track"
                    role="progressbar"
                    aria-label="Page image loading progress"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow={progress}
                >
                    <div className="page-loader-fill" style={{ width: `${progress}%` }} />
                    <span className="page-loader-star" style={{ left: `${progress}%` }} />
                </div>
            </div>
        </div>
    );
};

export default PageLoader;
