import {
  PanelTop,
  Paintbrush2,
  LayoutGrid,
  Armchair,
  Lamp,
  Trees,
  Blinds,
  Truck,
  ClipboardList,
  Eye,
  Hammer,
  GlassWater,
} from "lucide-react";
import { Specialization } from "@/common/types";

export const specializations: Specialization[] = [
  {
    id: 1,
    title: "False Ceiling",
    description:
      "We design and install elegant false ceilings that enhance acoustics, conceal wiring, and add a refined architectural dimension to any space.",
    icon: PanelTop,
  },
  {
    id: 2,
    title: "Wall Treatment",
    description:
      "From textured finishes to decorative panels, our wall treatments bring character and depth to your interiors with premium materials and craftsmanship.",
    icon: Paintbrush2,
  },
  {
    id: 3,
    title: "Flooring",
    description:
      "We offer a wide range of flooring solutions — from hardwood and tiles to marble and vinyl — tailored to complement your space's style and function.",
    icon: LayoutGrid,
  },
  {
    id: 4,
    title: "Furniture & Handicraft",
    description:
      "Our bespoke furniture and handcrafted pieces blend artistry with functionality, delivering timeless designs that reflect your personality and culture.",
    icon: Armchair,
  },
  {
    id: 5,
    title: "Lighting",
    description:
      "We curate and install lighting solutions that set the perfect mood — from ambient and task lighting to decorative fixtures that elevate every corner.",
    icon: Lamp,
  },
  {
    id: 6,
    title: "Landscape",
    description:
      "Our landscape design services transform outdoor spaces into lush, functional environments — balancing aesthetics, greenery, and natural harmony.",
    icon: Trees,
  },
  {
    id: 7,
    title: "Window Draperies",
    description:
      "We provide premium window drapery solutions including curtains, blinds, and sheers that add warmth, privacy, and elegance to your interiors.",
    icon: Blinds,
  },
  {
    id: 8,
    title: "Material Supply",
    description:
      "We source and supply high-quality interior and exterior materials, ensuring you get the right products at the right value for your project.",
    icon: Truck,
  },
  {
    id: 9,
    title: "Consultancy Service",
    description:
      "Our expert consultants guide you through design decisions, material selection, and project planning — making your vision clear and achievable.",
    icon: ClipboardList,
  },
  {
    id: 10,
    title: "Site Supervision",
    description:
      "We provide hands-on site supervision to ensure every detail of construction and finishing is executed to the highest standard, on time and on budget.",
    icon: Eye,
  },
  {
    id: 11,
    title: "Wood Carving",
    description:
      "Our skilled artisans craft intricate wood carvings for doors, panels, and decorative elements, preserving traditional craftsmanship with a modern touch.",
    icon: Hammer,
  },
  {
    id: 12,
    title: "Glass, Fiber & Aluminium Works",
    description:
      "We handle all kinds of glass, fiber, and aluminium installations — from partitions and facades to custom structural and decorative applications.",
    icon: GlassWater,
  },
];
