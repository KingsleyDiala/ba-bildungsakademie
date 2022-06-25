import * as React from 'react';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import DirectionsCarFilledOutlinedIcon from '@mui/icons-material/DirectionsCarFilledOutlined';
import BloodtypeOutlinedIcon from '@mui/icons-material/BloodtypeOutlined';
import Link from 'next/link';


const actions = [
  { icon: <SchoolOutlinedIcon sx={{ height: '25px', width: '25px' }} />, name: 'Bildungsakademie' },
  { icon: <DirectionsCarFilledOutlinedIcon sx={{ height: '25px', width: '25px' }} />, name: 'Fahrschule' },
  { icon: <BloodtypeOutlinedIcon sx={{ height: '25px', width: '25px' }} />, name: 'Pflege' },
];

export default function Tooltip() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <SpeedDial
        ariaLabel="SpeedDial tooltip example"
        sx={{ color: '#00062D', position: 'fixed', bottom: 46, right: 46 }}
        icon={<HomeOutlinedIcon />}
        onClose={handleClose}
        onOpen={handleOpen}
        open={open}
      >
        {actions.map((action) => (
          <SpeedDialAction
            key={action.name}
            icon={action.icon}
            tooltipTitle={action.name}
            tooltipOpen
            onClick={handleClose}
          />
        ))}
      </SpeedDial>
    </>
  );
}