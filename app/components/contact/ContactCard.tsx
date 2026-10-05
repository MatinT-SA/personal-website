"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";

type ContactCardProps = {
    icon: IconType;
    title: string;
    value: string;
    href?: string;
};

export default function ContactCard({
    icon: Icon,
    title,
    value,
    href,
}: ContactCardProps) {
    const [isActive, setIsActive] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    const isLink = Boolean(href && href !== "#");

    useEffect(() => {
        const handleOutsidePointer = (event: PointerEvent) => {
            if (
                cardRef.current &&
                !cardRef.current.contains(event.target as Node)
            ) {
                setIsActive(false);
            }
        };

        document.addEventListener("pointerdown", handleOutsidePointer);

        return () => {
            document.removeEventListener("pointerdown", handleOutsidePointer);
        };
    }, []);

    const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
        const isTouch = window.matchMedia("(hover: none)").matches;

        if (isTouch && !isActive) {
            event.preventDefault();
            setIsActive(true);
        }
    };

    return (
        <motion.div
            ref={cardRef}
            onClick={() => {
                if (!isLink) {
                    setIsActive((previous) => !previous);
                }
            }}
            className="relative flex flex-1 max-w-[500px] lg:max-w-[300px] h-[140px] bg-purple-primary justify-center items-center cursor-pointer m-5 rounded-md text-white overflow-hidden group"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
        >
            <div
                className={`absolute text-3xl text-blue-light transition-all duration-400 ${
                    isActive ? "scale-[4] opacity-0" : "scale-100 opacity-100"
                } group-hover:scale-[4] group-hover:opacity-0`}
            >
                <Icon />
            </div>

            <div
                className={`absolute inset-0 flex flex-col justify-center items-center text-center transition-opacity duration-400 ${
                    isActive ? "opacity-100" : "opacity-0"
                } group-hover:opacity-100`}
            >
                <h3
                    className={`text-md text-blue-light font-bold mb-2 transition-transform duration-300 ${
                        isActive ? "translate-y-0" : "translate-y-[-25px]"
                    } group-hover:translate-y-0`}
                >
                    {title}
                </h3>

                <span
                    className={`text-yellow-primary text-sm font-medium transition-transform duration-300 ${
                        isActive ? "translate-y-0" : "translate-y-2.5"
                    } group-hover:translate-y-0`}
                >
                    {value}
                </span>
            </div>

            {isLink && (
                <a
                    href={href}
                    onClick={handleLinkClick}
                    className="absolute inset-0 z-10"
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={
                        href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                    }
                    aria-label={title}
                >
                    <span className="sr-only">{title}</span>
                </a>
            )}
        </motion.div>
    );
}
