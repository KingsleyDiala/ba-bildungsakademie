import { useState } from "react";
import { Transition, Paper, Button } from "@mantine/core";
import { useClickOutside } from "@mantine/hooks";
import { FahrschuleMenu } from "../component";

// ICON
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

const scaleX = {
  in: { opacity: 1, transform: "scaleX(1)" },
  out: { opacity: 0, transform: "scaleX(0)" },
  common: { transformOrigin: "left" },
  transitionProperty: "transform, opacity",
};

const Fahrschule = () => {
  const [opened, setOpened] = useState(false);
  const clickOutsideRef = useClickOutside(() => setOpened(false));

  return (
    <div
      style={{
        width: "100%",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        margin: "auto",
      }}
    >
      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
        onClick={() => setOpened(true)}
      >
        <p>Fahrschule</p> <ChevronRightIcon />
      </div>
      <Transition
        mounted={opened}
        transition={scaleX}
        duration={200}
        timingFunction="ease"
      >
        {(styles) => (
          <Paper
            shadow="md"
            style={{
              ...styles,
              position: "absolute",
              top: -245,
              left: 230,
              right: 0,
              height: 120,
            }}
            ref={clickOutsideRef}
          >
            <FahrschuleMenu />
          </Paper>
        )}
      </Transition>
    </div>
  );
};

export default Fahrschule;
