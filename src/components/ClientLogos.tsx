import { Box, Car, Cpu, Leaf, Shirt, Sofa } from "lucide-react";

// Fictional client brands for the demo — swap for real logos (with permission) later.
const clients = [
  { name: "Lumen", sub: "Electronics", Icon: Cpu },
  { name: "Oasis", sub: "Home Goods", Icon: Sofa },
  { name: "Atlas", sub: "Auto Parts", Icon: Car },
  { name: "Pearl", sub: "Fashion House", Icon: Shirt },
  { name: "Dune", sub: "Foods", Icon: Leaf },
  { name: "Cubix", sub: "Trading", Icon: Box },
];

export function ClientLogos() {
  return (
    <ul dir="ltr" className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
      {clients.map(({ name, sub, Icon }) => (
        <li key={name} className="flex items-center justify-center gap-2 text-gray-400 grayscale transition-colors hover:text-primary-600">
          <Icon className="h-7 w-7" aria-hidden />
          <span className="leading-none">
            <span className="block font-heading text-lg font-bold tracking-tight">{name}</span>
            <span className="block text-[10px] uppercase tracking-[0.18em]">{sub}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
