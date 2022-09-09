import * as React from 'react';
import SpeedDial from '@mui/material/SpeedDial';
import SpeedDialAction from '@mui/material/SpeedDialAction';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import DirectionsCarFilledOutlinedIcon from '@mui/icons-material/DirectionsCarFilledOutlined';
import BloodtypeOutlinedIcon from '@mui/icons-material/BloodtypeOutlined';
import Link from 'next/link';


const actions = [
  {
    icon: (
      <Link href={"/startseite"}>
        <SchoolOutlinedIcon
          sx={{
            opacity: ".8",
            color: "#00062D",
            padding: "5px",
            height: "35px",
            width: "35px",
          }}
        />
      </Link>
    ),
    name: "Bildungsakademie",
  },
  {
    icon: (
      <Link target={'_blank'} href={"https://www.ba-fahrschule.de"}>
        <DirectionsCarFilledOutlinedIcon
          sx={{
            opacity: ".8",
            color: "#00062D",
            padding: "5px",
            height: "35px",
            width: "35px",
          }}
        />
      </Link>
    ),
    name: "Fahrschule",
  },
  {
    icon: (
      <Link target={"_blank"} href={'https://www.ba-pflege.de'}>
        <BloodtypeOutlinedIcon
          sx={{
            opacity: ".8",
            color: "#00062D",
            padding: "5px",
            height: "35px",
            width: "35px",
          }}
        />
      </Link>
    ),
    name: "Pflege",
  },
];

export default function Tooltip() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <SpeedDial
        ariaLabel="SpeedDial tooltip example"
        sx={{ color: '#00062D', position: 'fixed', bottom: 100, right: 46 }}
        icon={<Link href={'/'}><HomeOutlinedIcon /></Link>}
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