// Gabriel J 11/8/26 ~ 1700

import DialogContent from '@mui/material/DialogContent';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';

// Builds the DialogContent for adding a Garden
function AddGardenDialogContent({ garden, handleChange }) {
    return (
        <>
            <DialogContent>
                <Stack spacing={2} mt={1}>
                    <TextField data-testid="add-garden-dialog-Garden-id" label="Garden ID" name="gardenId"
                        value={garden.gardenId} onChange={handleChange} />
                    <TextField data-testid="add-garden-dialog-name" label="Name" name="name"
                        value={garden.name} onChange={handleChange} />
                    <TextField data-testid="add-garden-dialog-description" label="description" name="description"
                        value={garden.description} onChange={handleChange} />
                    <TextField data-testid="add-garden-dialog-year" label="Year" name="year"
                        value={garden.year} onChange={handleChange} />
                </Stack>
            </DialogContent>
        </>
    );
}
export default AddGardenDialogContent;