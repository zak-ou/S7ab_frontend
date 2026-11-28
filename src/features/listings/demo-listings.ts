import type { Listing } from "./types";

export const demoListings: readonly Listing[] = [
  {
    id: "123",
    availableFrom: "2026-09-01",
    title: "Chambre dans un appartement partagé",
    city: "Casablanca",
    neighborhood: "Maarif",
    type: "room",
    intent: "OFFER",
    status: "available",
    monthlyBudget: 2800,
    description: "Une chambre lumineuse avec accès à une cuisine et à un salon communs.",
  },
  {
    id: "124",
    availableFrom: "2026-10-01",
    title: "Colocation près du tramway",
    city: "Rabat",
    neighborhood: "Agdal",
    type: "shared_room",
    intent: "LOOKING_FOR_ROOMMATE",
    status: "reserved",
    monthlyBudget: 2400,
    description: "Une chambre meublée dans un appartement à deux pas des transports.",
  },
  {
    id: "125",
    availableFrom: "2026-11-01",
    title: "Chambre dans une colocation calme",
    city: "Tanger",
    type: "room",
    intent: "OFFER",
    status: "available",
    monthlyBudget: 2100,
    description: "Une chambre individuelle avec un espace de travail et une terrasse partagée.",
  },
];
