"use client";

import { motion } from "framer-motion";
import { useLocale } from "next-intl";
import {
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type MouseEvent,
} from "react";
import type { IconType } from "react-icons";

type SocialButtonStyle = CSSProperties & {
    "--brand-color": string;
};

type SocialButtonProps = {
    icon?: IconType;
    name: string;
    href: string;
    color: string;
    label: string;
    isEven: boolean;
};

export default function SocialButton({
    icon: SocialIcon,
    name,
    href,
    color,
    label,
    isEven,
}: SocialButtonProps) {
    const textRef = useRef<HTMLSpanElement>(null);
    const buttonRef = useRef<HTMLAnchorElement>(null);

    const [textWidth, setTextWidth] = useState(0);
    const [isActive, setIsActive] = useState(false);

    const locale = useLocale();
    const isRTL = locale === "fa";

    useEffect(() => {
        if (textRef.current) {
            setTextWidth(textRef.current.offsetWidth + 16);
        }
    }, []);

    useEffect(() => {
        const handleOutsidePointer = (event: PointerEvent) => {
            if (
                buttonRef.current &&
                !buttonRef.current.contains(event.target as Node)
            ) {
                setIsActive(false);
            }
        };

        document.addEventListener("pointerdown", handleOutsidePointer);

        return () => {
            document.removeEventListener("pointerdown", handleOutsidePointer);
        };
    }, []);

    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
        const isTouch = window.matchMedia("(hover: none)").matches;

        if (isTouch && !isActive) {
            event.preventDefault();
            setIsActive(true);
        }
    };

    return (
        <motion.a
            ref={buttonRef}
            href={href}
            onClick={handleClick}
            target="_blank"
            rel="noopener noreferrer"
            className={`group relative flex items-center w-[60px] mx-[30px] rounded-full bg-yellow-light ${
                isRTL ? "gap-3" : ""
            } shadow-lg cursor-pointer overflow-hidden transition-all duration-300 ease-out`}
            initial={{ opacity: 0, y: isEven ? 20 : -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.1 }}
            whileHover={{ width: 80 + textWidth }}
            animate={{
                width: isActive ? 80 + textWidth : 60,
            }}
            aria-label={name}
            style={
                {
                    "--brand-color": color,
                } as SocialButtonStyle
            }
        >
            <div className="flex justify-center items-center w-[60px] h-[60px] rounded-full bg-yellow-primary transition-colors duration-300 ease-out shrink-0">
                {SocialIcon && (
                    <SocialIcon
                        className="text-4xl text-black transition-colors duration-300 group-hover:text-(--brand-color)"
                        style={{
                            color: isActive ? color : undefined,
                        }}
                    />
                )}
            </div>

            <span
                ref={textRef}
                className={`ml-2 flex items-center font-medium text-2xl transition-opacity duration-300 whitespace-nowrap ${
                    isActive ? "opacity-100" : "opacity-0"
                } group-hover:opacity-100`}
                style={{ color }}
            >
                {label}
            </span>
        </motion.a>
    );
}
