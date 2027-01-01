import { getTranslations } from 'next-intl/server';
import { HeroSection } from '@/components/sections/HeroSection';
import {
  VillaBlueprintScene,
  type RoomItem,
} from '@/components/architecture/VillaBlueprintScene';
import type { EstateRoomId } from '@/lib/types';
import { RealizationsShowcase } from '@/components/sections/RealizationsShowcase';

const ROOM_IDS: readonly EstateRoomId[] = [
  'private-estates',
  'luxury-hospitality',
  'private-catering',
  'post-construction',
  'bespoke-concierge',
];

export default async function HomePage() {
  const tRooms = await getTranslations('rooms');

  const rooms: RoomItem[] = ROOM_IDS.map((id) => ({
    id,
    index: tRooms(`${id}.index`),
    levelLabel: tRooms(`${id}.levelLabel`),
    title: tRooms(`${id}.title`),
    summary: tRooms(`${id}.summary`),
  }));

  return (
    <>
      <HeroSection />
      <VillaBlueprintScene rooms={rooms} />
      <RealizationsShowcase/>
    </>
  );
}
