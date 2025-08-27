

import { Select, MenuItem, FormControl, InputLabel } from '@mui/material';

const Dropdown = ({
    label,
    id,
    value = [],  // Default value set
    handleChange,
    name,
    options = [], // Default empty array
    multiple=false,
    ...props
}) => {
    return (
        <FormControl>
            <InputLabel id={id}>{label}</InputLabel>
            <Select
                labelId={id}
                id={id}
                multiple={multiple}
                value={value} // Ensuring controlled component
                label={label}
                onChange={handleChange}
                name={name}
                {...props}
            >
                {options.map((option, index) => (
                    <MenuItem key={index} value={option}>{option}</MenuItem> 
                ))}
            </Select>
        </FormControl>
    );
};

export default Dropdown;
