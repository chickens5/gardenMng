// Gabriel J 12/6/26 ~ 1600

import { Edit as EditIcon } from '@mui/icons-material';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import axios from 'axios';
import { useState } from 'react';
import EditGardenDialogContent from './EditGardenDialogContent';

const apiUrl = import.meta.env.VITE_GARDEN;

// PUTs a garden and fetches fresh results using the API
function EditGarden({ gardenData, setGardens }) {
    const [open, setOpen] = useState(false); // initially hide edit diaglog window
    const [garden, setGarden] = useState({
        gardenId: '',
        name: '',
        description: '',
        year: 0
    });

    const handleClickOpen = () => {
        setOpen(true); // display edit dialog window 
        setGarden({
            gardenId: gardenData.gardenId,
            name: gardenData.name,
            description: gardenData.description,
            year: gardenData.year
        });
    };

    const handleClose = () => {
        setOpen(false); // close edit dialog window
    };

    const fetchGardens = async () => {
        const response = await axios.get(`${apiUrl}`); // returns Promise

        console.log(response.data);
        setGardens(response.data);
    };

    const editGarden = async (gardenId, garden) => {
        await axios.put(`${apiUrl}/${gardenId}`, garden);
        fetchGardens();
    };

    const handleSave = () => {
        editGarden(gardenData.gardenId, garden);
        setGarden({ gardenId: '', name: '', description: '', year: 0 });
        setOpen(false); // close edit dialog window
    }

    const handleChange = (event) => {
        const { name, value } = event.target;
        // Year accepts digits only
        if (name === 'year' && !/^\d*$/.test(value)) return;
        setGarden({ ...garden, [name]: value });
    }
    
// Edit button and the dialog for PUT
    return (
        <>
            <Tooltip title="Edit Garden">
                <IconButton data-testid={`edit-button-row-${gardenData.gardenId}`} aria-label="edit" size="small" onClick={handleClickOpen}>
                    <EditIcon fontSize="small" />
                </IconButton>
            </Tooltip>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Edit Garden</DialogTitle>
                <EditGardenDialogContent garden={garden} handleChange={handleChange} />
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button data-testid="edit-garden-save" onClick={handleSave}>Save</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default EditGarden;