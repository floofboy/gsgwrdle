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
  fontFamily: 'Galmuri11, sans-serif;',
  '& .MuiSelect-select': {
    fontFamily: 'Galmuri11, sans-serif;',
  },
  color: 'white',
  '.MuiSvgIcon-root': {
    color: 'white',
  },
  '& .MuiFormHelperText-root': {
    fontFamily: 'Galmuri11, sans-serif;',
    margin: 0,
    fontSize: 'small !important;',
  },
  '& .MuiInputBase-input': {
    fontFamily: 'Galmuri11, sans-serif;',
    color: 'white',
  },
  '& .MuiFormHelperText-root:not(.Mui-error)': {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  '& .MuiInputLabel-root': {
    fontFamily: 'Galmuri11, sans-serif;',
    color: 'white',
  },
  '.MuiOutlinedInput-notchedOutline': {
    borderColor: 'rgba(255, 255, 255, 0.7)',
  },
};

export default function GameGuessForm({
  chapter,
  handleChapterChange,
  character,
  handleCharacterChange,
  errorsByField,
}: {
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
            <p>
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
          >
            <MenuItem key="N/A" disabled></MenuItem>
            {Object.values(Characters).map((character) => (
              <MenuItem key={`guess-${character}`} value={character}>
                {character}
              </MenuItem>
            ))}
          </TextField>
          {character && (
            <p>
              <CharacterAffiliations character={character} />
            </p>
          )}
        </Box>
      </TableCell>
    </TableRow>
  );
}
