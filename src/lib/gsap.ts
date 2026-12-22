// Єдине місце, де підключається GSAP і реєструються плагіни.
// Імпортувати лише з клієнтських компонентів ("use client"), звідси, а не з пакетів напряму.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
