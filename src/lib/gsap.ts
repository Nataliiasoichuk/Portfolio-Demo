// Єдине місце, де підключається GSAP і реєструються плагіни.
// Імпортувати лише з клієнтських компонентів ("use client"), звідси, а не з пакетів напряму.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText, useGSAP };
