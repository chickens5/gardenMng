// Gabriel J 12/6/26 ~ 1600

import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import axios from 'axios';
import { useState } from 'react';

import AddGardenDialogContent from './AddGardenDialogContent';

const apiUrl = import.meta.env.VITE_GARDEN;

// POSTS a Garden and fetches fresh results using the API
function AddGarden({ setGardens }) {
    const [open, setOpen] = useState(false);
    const [garden, setGarden] = useState({
        gardenId: '',
        name: '',
        description: '',
        year: 0
    });

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleChange = (event) => {
        const { name, value } = event.target;
        // Garden ID and Year accept digits only
        if ((name === 'gardenId' || name === 'year') && !/^\d*$/.test(value)) return;
        setGarden({ ...garden, [name]: value });
    }

    const fetchGardens = async () => {
        const response = await axios.get(`${apiUrl}`); // returns Promise

        console.log(response.data);
        setGardens(response.data);
    };

    const addGarden = async (garden) => {
        await axios.post(`${apiUrl}`, garden);
        fetchGardens();
    };

    const handleSave = () => {
        addGarden(garden);
        setGarden({ gardenId: '', name: '', description: '', year: 0 });
        handleClose();
    }

// Add button and dialog for POST
    return (
        <>
            <Button data-testid="add-garden-button"
                sx={{ textTransform: 'none' }}
                style={{ backgroundColor: '#156082', color: 'white' }}
                onClick={handleClickOpen}>
                Add Garden
            </Button>
            <Dialog data-testid="add-garden-dialog" open={open} onClose={handleClose}>
                <DialogTitle>New Garden</DialogTitle>
                <AddGardenDialogContent garden={garden} handleChange={handleChange} />
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button data-testid="add-garden-save" onClick={handleSave}>Save</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default AddGarden;