import React from 'react'
import styled from 'styled-components';
import { device } from '../../../public/breakpoints';
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import Link from 'next/link';

const CategorySelect = () => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };


  return (
    <Container>
      <Button
        sx={{ height: '20px'}}
        id="basic-button"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        className="button"
      >
        <div>
          <FilterAltIcon /> <p>Filter</p>
        </div>
      </Button>
      <Menu
        sx={{ width: '100%' }}
        className='menu'
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
      >
        <Link href={"/kategorie/[kategorie]"} as={`/kategorie/deutsch`}>
          <MenuItem onClick={handleClose}>Deutsch</MenuItem>
        </Link>
        <Link href={"/kategorie/[kategorie]"} as={`/kategorie/englisch`}>
          <MenuItem onClick={handleClose}>Englisch</MenuItem>
        </Link>
        <Link href={"/kategorie/[kategorie]"} as={`/kategorie/coaching`}>
          <MenuItem onClick={handleClose}>Coaching</MenuItem>
        </Link>
        <Link href={"/kategorie/[kategorie]"} as={`/kategorie/geschaftlich`}>
          <MenuItem onClick={handleClose}>Geschäftlich</MenuItem>
        </Link>
      </Menu>
    </Container>
  );
}

export default CategorySelect;




// ==================== STYLED COMPONENTS =============
const Container = styled.div`
  width: 150px;
  height: 20px;
  & .button {
    color: ${({ theme }) => theme.color.secondary};
    height: 40px;
    background-color: ${({ theme }) => theme.color.accent2};
    opacity: .9;
    padding: 5px 20px;
  }
  & div {
    display: flex;
    align-items: center;
    justify-content: center;
    column-gap: 5px;
  }
  & .menu {
    display: none;
  }
`;
