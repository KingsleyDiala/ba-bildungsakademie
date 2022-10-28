import React, { useEffect, useState } from 'react'
import styled from 'styled-components';
import { device } from '../../../public/breakpoints';
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import Link from 'next/link';

const CategorySelect = ({ courses, setCoursesToShow }) => {
  // set filter argument
  const [arg, setArg] = React.useState('alle');

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };


  // Filter courses array and return courses of specific category
  useEffect(() => {
    // Array stored matched objects
    const arr = [];
    // Filter for argument category in courses array
    const categories = courses.forEach((singleCourse) => {
      if (arg === "alle") arr.push(singleCourse);
      singleCourse.categories.forEach((singleCategory) => {
        if (singleCategory.slug === arg) arr.push(singleCourse);
      });
    });
    setCoursesToShow(arr);
  }, [arg, courses, setCoursesToShow])
  



  return (
    <Container>
      <Button
        sx={{ height: "20px" }}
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
        sx={{ width: "100%" }}
        className="menu"
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "basic-button",
        }}
      >
          <MenuItem
            onClick={() => {
              handleClose();
              setArg("alle");
            }}
          >
            Alle
        </MenuItem>
          <MenuItem
            onClick={() => {
              handleClose();
              setArg("sprache");
            }}
          >
            Sprache
        </MenuItem>
          <MenuItem
            onClick={() => {
              handleClose();
              setArg("deutsch");
            }}
          >
            Deutsch
        </MenuItem>
        
          <MenuItem
            onClick={() => {
              handleClose();
              setArg("englisch");
            }}
          >
            Englisch
          </MenuItem>

          <MenuItem
            onClick={() => {
              handleClose();
              setArg("coaching");
            }}
          >
            Coaching
          </MenuItem>

          <MenuItem
            onClick={() => {
              handleClose();
              setArg("geschaftlich");
            }}
          >
            Geschäftlich
          </MenuItem>

          <MenuItem
            onClick={() => {
              handleClose();
              setArg("arbeitsvermittlung");
            }}
          >
            Vermittlung
          </MenuItem>

          <MenuItem
            onClick={() => {
              handleClose();
              setArg("fahrschule");
            }}
          >
            Fahrschule
          </MenuItem>

          <MenuItem
            onClick={() => {
              handleClose();
              setArg("weiterbildung");
            }}
          >
            Weiterbildung
          </MenuItem>

          <MenuItem
            onClick={() => {
              handleClose();
              setArg("umschulung");
            }}
          >
            Umschulung
          </MenuItem>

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
