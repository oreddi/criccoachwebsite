'use client';
import dynamic from 'next/dynamic';

/* The 3D world only runs in the browser. */
const Experience = dynamic(() => import('./Experience'), { ssr: false });
export default function ExperienceLoader() { return <Experience />; }
