import TextField from '@mui/material/TextField';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { CHAPTERS, LATEST_CHAPTER } from '../constants/chapters';
import { Characters, type Character } from '../constants/enums/Characters';
import MenuItem from '@mui/material/MenuItem';
import { Box } from '@mui/material';
import CharacterAffiliations from './CharacterAffiliations';

type EventHandler = (event: React.ChangeEvent<HTMLInputElement>) => void;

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
            sx={{
              minWidth: 125,
              color: 'white',
              '& .MuiInputBase-input': {
                color: 'white',
              },
              '& .MuiFormHelperText-root:not(.Mui-error)': {
                color: 'rgba(255, 255, 255, 0.7)',
              },
              '& .MuiInputLabel-root.Mui-focused': {
                color: 'white',
              },
              '.MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(255, 255, 255, 0.7)',
              },
            }}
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
            sx={{
              minWidth: 125,
              color: 'white',
              '.MuiSvgIcon-root': {
                color: 'white',
              },
              '& .MuiInputBase-input': {
                color: 'white',
              },
              '& .MuiFormHelperText-root:not(.Mui-error)': {
                color: 'rgba(255, 255, 255, 0.7)',
              },
              '& .MuiInputLabel-root.Mui-focused': {
                color: 'white',
              },
              '.MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(255, 255, 255, 0.7)',
              },
            }}
            slotProps={{
              inputLabel: { sx: { color: 'white' } },
              select: {
                MenuProps: {
                  slotProps: {
                    paper: {
                      sx: {
                        backgroundColor: '#272727',
                        color: 'white',
                        '& .MuiMenuItem-root': {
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
