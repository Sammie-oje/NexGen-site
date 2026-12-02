import { ArrowRight, ArrowUpRight } from "lucide-react";

import CrossPen from "../assets/images/Ruler Cross Pen.svg?react";
import SmartPhone from "../assets/images/Smartphone 2.svg?react";
import CodeCircle from "../assets/images/Code Circle.svg?react";
import Clover from "../assets/images/Widget 6.svg?react";
import Balloon from "../assets/images/Balloon.svg?react";
import MagicStick from "../assets/images/Magic Stick 2.svg?react";

import ZenithFitnessImg from "../assets/images/Image (7).png";
import AauraImg from "../assets/images/Image (8).png";
import WadeWarren from "../assets/images/Wade-warren.png";
import SarahThompson from "../assets/images/Sarah-thompson.png";
import LisaWilliams from "../assets/images/Lisa-williams.png";

export const hero = {
  title: "Digital Solutions that drive success",
  text: "At NexGen, we believe in the transformative power of digital solutions. Our teams of experts to helping businesses like yours thrive in the fast-paced digital landscape",
  action: { label: "Start a Project", icon: ArrowRight },
  ticker: [
    "Branding",
    "Digital Marketing",
    "App development",
    "Web development",
    "Web design",
  ],
};

export const stats = {
  items: [
    { label: "Clients", value: "200+" },
    { label: "Projects", value: "280+" },
    { label: "Happy Clients", value: "100%" },
    { label: "Followers", value: "420k" },
  ],
  featured: { label: "Years of Experience", value: "10+" },
  action: { label: "Know more", icon: ArrowUpRight },
};

export const reasons = {
  title: "Reasons to choose NexGen for your digital journey",
  items: [
    {
      title: "Expertise in cutting-edge technologies",
      text: "NexGen ensures your projects are powered by state-of-the-art technologies, guaranteeing…",
    },
    {
      title: "Proven track record of success",
      text: "NexGen demonstrates a consistent ability to meet client and exceeed client expectations, providing reliable…",
    },
    {
      title: "Client-centric approach",
      text: "At NexGen, we prioritize understanding our clients'unique requirements, fostering…",
    },
    {
      title: "Dedicated team of professionals",
      text: "Our professionals bring a wealth of expertise to the table, ensuring the delivery of top-notch, scalable…",
    },
  ],
};

export const services = {
  title: "Our services",
  items: [
    {
      title: "Web design",
      bid: 1500,
      icon: CrossPen,
      text: "Our Web Design service is all about creating visually stunning and user friendly websites that leave a lasting.",
    },
    {
      title: "Mobile app development",
      bid: 2500,
      icon: SmartPhone,
      text: "With our Mobile App Development service, we harness the power of mobile technology to create cutting-edge applications.",
    },
    {
      title: "Web development",
      bid: 1800,
      icon: CodeCircle,
      text: "Our Web Development service is focused on turning your website into a powerful digital asset. We utilize the latest technologies and industry best practices to build websites.",
    },
    {
      title: "Digital Marketing",
      bid: 1200,
      icon: Clover,
      text: "In the digital age, marketing is a critical aspect of your business's success. Our Digital Marketing service employs data-driven strategies to enhance your brand's visibility.",
    },
  ],
};

export const works = {
  title: "Our works",
  items: [
    {
      title: "A-aura ecommerce",
      icon: MagicStick,
      productImage: AauraImg,
      category: "Web design & development",
      time: 3,
      text: "A complete overhaul of a corporate website to enhance its brand identity and user experience",
    },
    {
      title: "Zenith fitness app",
      icon: Balloon,
      productImage: ZenithFitnessImg,
      category: "Mobile app development",
      time: 6,
      text: "An all-in-one health and wellness app that offers personalized fitness plans, nutrition guidance ",
    },
  ],
};

export const testimonials = {
  title: "Testimonials",
  items: [
    {
      title: "NexGen turned our business around!",
      text: "Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!",
      name: "Sarah Thompson",
      occupation: "CEO of BlueBoom",
      image: SarahThompson,
    },
    {
      title: "NexGen turned our business around!",
      text: "Their digital marketing strategies helped us reach new customers and increase our revenue by 30% within just a few months. Highly recommended!",
      name: "Wade Warren",
      occupation: "Art Director",
      image: WadeWarren,
    },
    {
      title: "Working with NexGen was a pleasure.",
      text: "Their web design team created a stunning website that perfectly captured our brand's essence. The feedback from our customers has been overwhelmingly positive",
      name: "Lisa Williams",
      occupation: "CEO of HealthTech",
      image: LisaWilliams,
    },
  ],
};

export const faqs = {
  title: "Frequently Asked Questions",
  items: [
    {
      question: "How long does it take to complete a web development project?",
      answer:
        "The timeline varies depending on the project's complexity and requirements. Our team strives to deliver projects on time while maintaining the highest quality standards.",
    },
    {
      question: "Can you handle large-scale mobile-app development projects?",
      answer:
        "Yes, our team has the experience and resources to take on projects of any size. We plan carefully, scale our workflow to match your needs, and keep communication open so your project stays on track from start to finish.",
    },
    {
      question: "Can you integrate third-party APIs into our mobile app?",
      answer:
        "Absolutely. We regularly integrate third-party services such as payment gateways, analytics, and authentication providers. Each integration is built securely and tested thoroughly to ensure it performs reliably within your app.",
    },
    {
      question:
        "How do you ensure cross-platform compatibility for mobile apps?",
      answer:
        "We build with modern cross-platform frameworks and test across a wide range of devices, screen sizes, and operating systems. This helps us deliver a consistent, high-quality experience for every user, regardless of their platform.",
    },
    {
      question: "What is your approach to user experience (UX) design?",
      answer:
        "We start by understanding your users and business goals, then design intuitive interfaces through research, wireframing, and prototyping. Every decision is validated with feedback so the final product is both easy to use and visually engaging.",
    },
  ],
  form: {
    title: "Ask your question",
    submitLabel: "Send your message",
    fields: [
      {
        name: "name",
        label: "Name",
        placeholder: "Enter your name",
        type: "text",
      },
      {
        name: "email",
        label: "Email",
        placeholder: "Enter your email",
        type: "email",
      },
      {
        name: "question",
        label: "Your question",
        placeholder: "Enter your question here ……",
        type: "textarea",
      },
    ],
  },
};
