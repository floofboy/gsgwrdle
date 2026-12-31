import { Stack } from '@mui/material';
import { CHARACTER_AFFILIATIONS } from '../constants/character-affiliations';
import type { Character } from '../constants/enums/Characters';

export default function CharacterAffiliations({
  character,
}: {
  character: Character;
}) {
  return (
    <Stack>
      {CHARACTER_AFFILIATIONS[character].map((affiliation) => (
        <span key={`${character}-${affiliation}`}>
          <span>{affiliation}</span>
          <br />
        </span>
      ))}
    </Stack>
  );
}
