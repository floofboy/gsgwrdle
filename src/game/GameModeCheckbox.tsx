import { Checkbox, FormControlLabel } from '@mui/material';

export default function GameModeCheckbox({
  choiMode,
  mode,
  checked,
  disabled,
  handleChange,
}: {
  choiMode: boolean;
  checked: boolean;
  disabled?: boolean;
  mode: string;
  handleChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const checkboxColour = choiMode ? 'secondary.dark' : 'secondary.light';
  const checkboxColours = {
    color: checkboxColour,
    '&.Mui-checked': {
      color: checkboxColour,
    },
  };
  const checkboxLabelColours = {
    '& .MuiFormControlLabel-label': {
      color: checkboxColour,
      fontWeight: 'bold',
    },
  };

  return (
    <FormControlLabel
      control={
        <Checkbox
          color="secondary"
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          sx={checkboxColours}
        />
      }
      label={`${mode} Mode`}
      sx={checkboxLabelColours}
    />
  );
}
