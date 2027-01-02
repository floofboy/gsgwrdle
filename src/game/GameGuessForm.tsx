import TextField from '@mui/material/TextField';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { CHAPTERS, LATEST_CHAPTER } from '../constants/chapters';
import { Characters, type Character } from '../constants/enums/Characters';
import MenuItem from '@mui/material/MenuItem';
import { Box } from '@mui/material';
import CharacterAffiliations from './CharacterAffiliations';

type EventHandler = (event: React.ChangeEvent<HTMLInputElement>) => void;

const FIELD_STYLE_OVERRIDES = {
  minWidth: 125,
  width: '100%',
  color: 'white',
  '.MuiSvgIcon-root': {
    color: 'text.primary',
  },
  '& .MuiFormHelperText-root': {
    margin: 0,
    fontSize: 'small !important;',
  },
  '& .MuiInputBase-input': {
    color: 'text.primary',
  },
  '& .MuiFormHelperText-root:not(.Mui-error)': {
    color: 'text.primary',
  },
  '& .MuiInputLabel-root': {
    color: 'text.primary',
  },
  '.MuiOutlinedInput-notchedOutline': {
    borderColor: 'text.primary',
  },
};

export default function GameGuessForm({
  characterMode,
  chapter,
  handleChapterChange,
  character,
  handleCharacterChange,
  errorsByField,
}: {
  characterMode: Character | undefined;
  chapter?: number | '';
  handleChapterChange: EventHandler;
  character: Character | '';
  handleCharacterChange: EventHandler;
  errorsByField: Record<string, string>;
}) {
  return (
    <TableRow className="form">
      <TableCell style={{ verticalAlign: 'top' }}>
        <Box>
          <TextField
            id="game-guess-chapter"
            sx={FIELD_STYLE_OVERRIDES}
            type="number"
            label="Chapter"
            slotProps={{
              inputLabel: { sx: { color: 'white' } },
              htmlInput: { min: 1, max: LATEST_CHAPTER },
            }}
            value={chapter ?? ''}
            onChange={handleChapterChange}
            error={!!errorsByField.chapter}
            helperText={errorsByField.chapter}
          />
          {chapter && CHAPTERS[chapter] && (
            <p className="info">
              (Part {CHAPTERS[chapter]?.part}) {CHAPTERS[chapter]?.arc}
            </p>
          )}
        </Box>
      </TableCell>
      <TableCell style={{ verticalAlign: 'top' }}>
        <Box>
          <TextField
            id="game-guess-character-select"
            select
            sx={FIELD_STYLE_OVERRIDES}
            slotProps={{
              inputLabel: { sx: { color: 'white' } },
              select: {
                MenuProps: {
                  slotProps: {
                    paper: {
                      sx: {
                        backgroundColor: '#12234a',
                        color: 'white',
                        '& .MuiMenuItem-root': {
                          fontFamily: 'Galmuri11, sans-serif;',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.12)',
                          },
                          '&.Mui-selected': {
                            backgroundColor: 'rgba(255, 255, 255, 0.24)',
                            '&:hover': {
                              backgroundColor: 'rgba(255, 255, 255, 0.32)',
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            }}
            label="Character"
            value={character}
            onChange={handleCharacterChange}
            error={!!errorsByField.character}
            helperText={errorsByField.character}
            disabled={characterMode !== undefined}
          >
            <MenuItem key="N/A" disabled></MenuItem>
            {Object.values(Characters).map((character) => (
              <MenuItem key={`guess-${character}`} value={character}>
                {character}
              </MenuItem>
            ))}
          </TextField>
          {(character || characterMode) && (
            <Box className="info">
              <CharacterAffiliations
                character={character || characterMode || Characters.Choi}
              />
            </Box>
          )}
        </Box>
      </TableCell>
    </TableRow>
  );
}
