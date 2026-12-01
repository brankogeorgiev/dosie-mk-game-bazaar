import valmont from "@/assets/game-valmont.jpg";
import halvard from "@/assets/game-halvard.jpg";
import wedding from "@/assets/game-wedding.jpg";

const BUILT_IN: Record<string, string> = {
  "posledniot-chas-na-valmont": valmont,
  "tivko-vozenje-port-halvard": halvard,
  "dodeka-smrtta-ne-ne-razdeli": wedding,
};

export function gameCover(game: { slug: string; cover_image: string | null }): string {
  return game.cover_image || BUILT_IN[game.slug] || valmont;
}
