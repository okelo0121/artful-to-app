import { GameItem } from "@/components/ItemCard";

import item1 from "@/assets/item1.jpg";
import item2 from "@/assets/item2.jpg";
import item3 from "@/assets/item3.jpg";
import item4 from "@/assets/item4.jpg";

export const mockItems: GameItem[] = [
  {
    id: "1",
    title: "Ethereal Blade of Storm",
    game: "CyberRealm",
    price: "8.5 ETH",
    priceUsd: "~$28,500",
    image: item1,
    trending: true,
    rarity: "legendary",
  },
  {
    id: "2",
    title: "Guardian's Crystal",
    game: "MysticQuest",
    price: "8.5 ETH",
    priceUsd: "~$28,500",
    image: item2,
    rarity: "mythic",
  },
  {
    id: "3",
    title: "Prismatic Core",
    game: "ElementalWars",
    price: "8.5 ETH",
    priceUsd: "~$28,500",
    image: item3,
    rarity: "rare",
  },
  {
    id: "4",
    title: "Storm Caller's Staff",
    game: "Game King",
    price: "8.5 ETH",
    priceUsd: "~$28,500",
    image: item4,
    rarity: "legendary",
  },
  {
    id: "5",
    title: "Shadow Assassin Blade",
    game: "DarkRealm",
    price: "12.3 ETH",
    priceUsd: "~$41,200",
    image: item1,
    trending: true,
    rarity: "mythic",
  },
  {
    id: "6",
    title: "Phoenix Wing Shield",
    game: "FireLands",
    price: "6.7 ETH",
    priceUsd: "~$22,400",
    image: item2,
    rarity: "legendary",
  },
];

export const stats = {
  itemsListed: "20.5k",
  volume24h: "20 ETH",
  activeUsers: "20.5k"
};