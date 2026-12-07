// Gabriel J 12/6/26 ~ 1600

import Button from '@mui/material/Button';
import { Delete as DeleteIcon } from '@mui/icons-material';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Snackbar from '@mui/material/Snackbar';

import { DataGrid, GridToolbar } from '@mui/x-data-grid';

import { useEffect, useState } from "react";
import axios from "axios";

import AddGarden from "./AddGarden";
import EditGarden from "./EditGarden";
import SearchBox, { useGardenSearch } from "./SearchBox";
import "./GardenTable.css";


const apiUrl = import.meta.env.VITE_GARDEN;

function GardenTable({ logOut }) {


  const [gardens, setGardens] = useState([]);
  const search = useGardenSearch(gardens);
  const [loggingOut, setLoggingOut] = useState(false);
  const [isDelete, setDelete] = useState(false);

  const handleSignOut = () => {
  setLoggingOut(true);
  setTimeout(logOut, 1500);
  };

const handleDelete = (gardenId) => {
  setDelete(true);
  setTimeout(() => {
    deleteGarden(gardenId);
    setDelete(false);
  }, 3000);
};

  const fetchGardens = async () => {
    const response = await axios.get(`${apiUrl}`); // returns Promise

    console.log(response.data);
    setGardens(response.data);
  };

  const deleteGarden = async (gardenId) => {
    await axios.delete(`${apiUrl}/${gardenId}`);
    fetchGardens();
  };

  useEffect(() => {
    fetchGardens();
  }, []);



  const columns = [
    { field: 'gardenId', headerName: 'Garden ID', width: 120, headerAlign: 'center', align: 'center', headerClassName: 'custom-header' },
    { field: 'name', headerName: 'Name', width: 180, headerAlign: 'center', align: 'center', headerClassName: 'custom-header' },
    { field: 'description', headerName: 'description', width: 180, headerAlign: 'center', align: 'center', headerClassName: 'custom-header' },
    { field: 'year', headerName: 'Year', width: 80, headerAlign: 'center', align: 'center', headerClassName: 'custom-header' },
    {
      field: 'edit',
      headerName: '',
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      headerClassName: 'custom-header',
      headerAlign: 'center',
      align: 'center',
      renderCell: (params) =>
        <EditGarden gardenData={params.row} setGardens={setGardens} />
    },
    {
      field: 'delete',
      headerName: '',
      width: 80,
      sortable: false,
      filterable: false,
      disableColumnMenu: true,
      headerClassName: 'custom-header',
      headerAlign: 'center',
      align: 'center',
      renderCell: (params) => (
      <Tooltip data-testid={`delete-button-row-${params.row.gardenId}`} title="Delete Garden">
        <IconButton aria-label="delete" size="small" onClick={() => handleDelete(params.row.gardenId)}>
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    ),
        },
      ];

  return (
    <div className="bg-container">

      <h1> Garden Table Management </h1>

      <div className="tbl-container">

        {/* Filters on every keystroke */}
        <SearchBox value={search.query} onChange={(e) => search.setQuery(e.target.value)} />

      <div className="btn-container">
        <AddGarden setGardens={setGardens}/>

        <Button data-testid="sign-out-button" variant="outlined" sx={{ textTransform: 'none' }}
         onClick={handleSignOut} disabled={loggingOut}>
          Sign Out
         </Button>

        <Snackbar open={isDelete} message="Deleting Garden" />

        <Snackbar open={loggingOut} message="Logging out" />
        </div>

        <DataGrid data-testid="garden-table"
          rows={search.filteredRows}
          columns={columns}
          disableRowSelectionOnClick={true}
          getRowId={row => row.gardenId}
          getRowClassName={(params) =>
            params.indexRelativeToCurrentPage % 2 === 0 ? 'hot' : 'cold'
          }

    // Extra Feature:
    // built-in toolbar quick filter that debounces searches instead of by keystroke
          slots={{ toolbar: GridToolbar }}
                slotProps={{
                toolbar: {
                    showQuickFilter: true,
                    quickFilterProps: { debounceMs: 500 }, // delays the search execution 
                },
                }}
          sx={{
            boxShadow: 2,
            '& .MuiDataGrid-cell:hover': {
              color: 'primary.main',
            },
            '& .cold': {
              backgroundColor: '#e7f0f7',
              color: 'black',
            },
            '& .hot': {
              backgroundColor: '#ccdfef',
              color: 'black',
            },
          }}

        />
      </div>
    </div>
  );
}

export default GardenTable;