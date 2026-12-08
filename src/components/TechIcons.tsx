import React from "react";
import type { SkillItem } from "@/data/portfolio";

interface TechIconProps {
  iconKey: SkillItem["iconKey"];
  className?: string;
}

export function TechIcon({ iconKey, className = "h-5 w-5" }: TechIconProps) {
  switch (iconKey) {
    case "html5":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
          <path fill="#EF652A" d="M12 3.5v16.9l6-1.6L19.3 3.5H12z" />
          <path
            fill="#FFFFFF"
            d="M12 10.6H8.6l-.2-2.4H12V5.9H6l.6 7h5.4v-2.3zm0 5.6l-2.8-.8-.2-2H6.7l.3 3.8 5 1.4v-2.4z"
          />
          <path
            fill="#EBEBEB"
            d="M12 10.6v2.3h2.9l-.3 2.5-2.6.8v2.4l5-1.4.7-6.6H12zm0-4.7v2.3h5.7l.2-2.3H12z"
          />
        </svg>
      );
    case "css3":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
          <path fill="#33A9DC" d="M12 3.5v16.9l6-1.6L19.3 3.5H12z" />
          <path
            fill="#FFFFFF"
            d="M12 10.6H8.2l-.2-2.3H12V6H5.9l.6 6.9H12v-2.3zm0 5.6l-2.7-.8-.2-1.9H6.8l.3 3.7 4.9 1.4v-2.4z"
          />
          <path
            fill="#EBEBEB"
            d="M12 10.6v2.3h2.8l-.3 2.5-2.5.8v2.4l4.9-1.4.8-6.6H12zm0-4.6v2.3h5.7l.2-2.3H12z"
          />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <path
            fill="#111827"
            d="M10.8 16.5c0 1.3-.8 2-2.1 2-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.5.6.9.6.4 0 .6-.2.6-.8v-4.9h1.4v5zm5.8.2c0 1.2-.9 1.9-2.4 1.9-1.1 0-2-.5-2.5-1.3l1.2-.8c.3.5.7.8 1.3.8.6 0 1-.2 1-.6 0-.4-.3-.6-1.1-.9l-.5-.2c-1.2-.5-1.9-1.1-1.9-2.2 0-1.1.9-1.9 2.2-1.9 1 0 1.7.3 2.2 1.1l-1.2.7c-.2-.4-.5-.6-1-.6s-.8.2-.8.6c0 .4.2.6.9.9l.5.2c1.4.6 2.1 1.1 2.1 2.3z"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M12.2 11.7h-2.1v6.8H8.6v-6.8H6.5v-1.3h5.7v1.3zm5.9 4.5c0 1.4-1 2.4-2.7 2.4-1.1 0-2-.4-2.6-1.1l1-1c.5.5 1 .8 1.7.8.7 0 1.1-.3 1.1-.8 0-.5-.3-.7-1.2-1l-.6-.2c-1.2-.4-1.9-1-1.9-2.2 0-1.3 1-2.2 2.5-2.2 1 0 1.8.3 2.4 1l-.9 1c-.4-.4-.9-.7-1.5-.7-.6 0-1 .3-1 .7 0 .4.3.7 1.1 1l.6.2c1.3.5 2 1.1 2 2.1z"
          />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1.3" fill="none">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="currentColor" className="text-zinc-900 dark:text-zinc-100" />
          <path
            d="M8.5 16V8l7.8 9.8M15.5 8v5.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            className="text-white dark:text-zinc-950"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9.9 2 2 4.3 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.4 7.1 14.3 6 12 6zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9.9 2 2 4.3 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.4 13.1 9.3 12 7 12z"
          />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#3776AB"
            d="M11.9 2.5c-4.2 0-3.9 1.8-3.9 1.8v1.9h4v.6H6.4S3.5 6.5 3.5 11s2.5 4.3 2.5 4.3h1.5v-2.1s-.1-2.5 2.5-2.5h4.3s2.4 0 2.4-2.3V4.8s.4-2.3-4.8-2.3zm-2.3 1.3a.8.8 0 110 1.6.8.8 0 010-1.6z"
          />
          <path
            fill="#FFD43B"
            d="M12.1 21.5c4.2 0 3.9-1.8 3.9-1.8v-1.9h-4v-.6h5.6s2.9.3 2.9-4.2-2.5-4.3-2.5-4.3h-1.5v2.1s.1 2.5-2.5 2.5H9.7s-2.4 0-2.4 2.3v3.6s-.4 2.3 4.8 2.3zm2.3-1.3a.8.8 0 110-1.6.8.8 0 010 1.6z"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#5FA04E"
            d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2z"
          />
          <path
            fill="#FFFFFF"
            d="M10.5 8.5h2.2c1.8 0 2.9 1 2.9 2.7 0 1.7-1.1 2.7-2.9 2.7h-1.1v2.6h-1.1V8.5zm1.1 4.4h1.1c1 0 1.7-.6 1.7-1.7s-.7-1.7-1.7-1.7h-1.1v3.4z"
          />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect
            x="2"
            y="4"
            width="20"
            height="16"
            rx="4"
            fill="currentColor"
            className="text-zinc-800 dark:text-zinc-200"
          />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="ui-monospace, monospace"
            fontWeight="700"
            fill="currentColor"
            className="text-white dark:text-zinc-950"
          >
            ex
          </text>
        </svg>
      );
    case "restapi":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <path
            d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 6l-4 12"
            stroke="#818CF8"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#00758F" strokeWidth="1.8" fill="rgba(0,117,143,0.16)" />
          <path d="M4.5 6.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11" stroke="#00758F" strokeWidth="1.8" />
          <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" stroke="#F29111" strokeWidth="1.8" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#336791" strokeWidth="1.8" fill="rgba(51,103,145,0.22)" />
          <path d="M4.5 6.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11" stroke="#336791" strokeWidth="1.8" />
          <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" stroke="#60A5FA" strokeWidth="1.6" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#47A248"
            d="M12 2.5c2.8 3.2 4.8 6.4 4.8 10 0 3.3-1.8 5.9-4.1 7.2l-.7.4-.7-.4c-2.3-1.3-4.1-3.9-4.1-7.2 0-3.6 2-6.8 4.8-10z"
          />
          <path fill="#A6E3A1" d="M12 2.5v17.6l.7-.4c2.3-1.3 4.1-3.9 4.1-7.2 0-3.6-2-6.8-4.8-10z" opacity="0.45" />
          <rect x="11.4" y="19.5" width="1.2" height="2.5" fill="#47A248" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.5" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15.5" r="1.4" fill="#FFFFFF" />
          <circle cx="15.5" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M12 9.5v5M12.5 10.5l2.2 1.2" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#007ACC"
            d="M17.5 2.6L9.4 10l-4.6-3.5L3 7.6v8.8l1.8 1.1L9.4 14l8.1 7.4 3.5-1.6V4.2l-3.5-1.6zm-.3 5v8.8L12.1 12l5.1-4.4z"
          />
        </svg>
      );
    case "docker":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path
            fill="#2496ED"
            d="M13 6h2.5v2.2H13V6zm-3 0h2.5v2.2H10V6zm-3 0h2.5v2.2H7V6zm0 2.8h2.5V11H7V8.8zm3 0h2.5V11H10V8.8zm3 0h2.5V11H13V8.8zm3 0h2.5V11H16V8.8zm4.8 2.5c-.5-.4-1.6-.6-2.5-.3-.1-.9-.7-1.7-1.5-2.3l-.3-.2-.2.3c-.4.7-.5 1.6-.2 2.4.1.4.3.7.5 1H3.2c-.3 1.7.1 3.7 1.3 5.2 1.3 1.6 3.3 2.5 5.9 2.5 5.4 0 9.4-2.5 11.2-6.8.7 0 2.1 0 2.9-1.3.1-.1.2-.4.3-.6l-.2-.2c-.6-.4-1.1-.5-1.8-.4z"
          />
        </svg>
      );
    case "postman":
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path
            d="M14.8 8.2l-5.6 5.6 1.5 1.5 5.6-5.6-1.5-1.5zM8.2 15.8l2-2 .8.8-2 2-.8-.8z"
            fill="#FFFFFF"
          />
          <circle cx="15.8" cy="8.2" r="1.2" fill="#FFFFFF" />
        </svg>
      );
  }
}
