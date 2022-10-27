import React, { useState } from 'react';
import styled  from 'styled-components';
import { device } from '../../../public/breakpoints';

// Import Mantine modules
import { Stepper, Button, Group } from "@mantine/core";

// Import rating modules
import { createStyles } from "@mantine/core";
import PropTypes from "prop-types";
import { styled as styles } from "@mui/material/styles";
import Rating from "@mui/material/Rating";
import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";
import SentimentSatisfiedIcon from "@mui/icons-material/SentimentSatisfied";
import SentimentSatisfiedAltIcon from "@mui/icons-material/SentimentSatisfiedAltOutlined";
import SentimentVerySatisfiedIcon from "@mui/icons-material/SentimentVerySatisfied";



// Create custom styles
const useStyles = createStyles((theme) => ({

}))
// MUI Rating logic
const StyledRating = styles(Rating)(({ theme }) => ({
  "& .MuiRating-iconEmpty .MuiSvgIcon-root": {
    color: theme.palette.action.disabled,
  },
}));

const customIcons = {
  1: {
    icon: (
      <SentimentVeryDissatisfiedIcon
        sx={{ transform: "scale(2)", marginRight: "2rem" }}
        color="error"
      />
    ),
    label: "Very Dissatisfied",
  },
  2: {
    icon: (
      <SentimentDissatisfiedIcon
        sx={{ transform: "scale(2)", marginRight: "2rem" }}
        color="error"
      />
    ),
    label: "Dissatisfied",
  },
  3: {
    icon: (
      <SentimentSatisfiedIcon
        sx={{ transform: "scale(2)", marginRight: "2rem" }}
        color="warning"
      />
    ),
    label: "Neutral",
  },
  4: {
    icon: (
      <SentimentSatisfiedAltIcon
        sx={{ transform: "scale(2)", marginRight: "2rem" }}
        color="success"
      />
    ),
    label: "Satisfied",
  },
  5: {
    icon: (
      <SentimentVerySatisfiedIcon
        sx={{ transform: "scale(2)" }}
        color="success"
      />
    ),
    label: "Very Satisfied",
  },
};

function IconContainer(props) {
  const { value, ...other } = props;
  return <span {...other}>{customIcons[value].icon}</span>;
}

IconContainer.propTypes = {
  value: PropTypes.number.isRequired,
};


const FeedbackSection = () => {

  const [active, setActive] = useState(0);
  const nextStep = () =>
    setActive((current) => (current < 4 ? current + 1 : current));
  const prevStep = () =>
    setActive((current) => (current > 0 ? current - 1 : current));

  return (
    <Section id="feedback">
      <Container>
        <Stepper active={active} onStepClick={setActive} breakpoint="sm">
          {/*  ============== STEP ONE ============== */}
          <Stepper.Step
            label="Erster Schritt"
            description="Empfehlung"
            allowStepSelect={active > 0}
          >
            <Box>
              <h5>
                Wie wahrscheinlich ist es, dass Sie unsere Produkte oder
                Dienstleistungen Ihren Freunden oder Kollegen weiterempfehlen
                würden?
              </h5>
              <StyledRating
                size="large"
                name="highlight-selected-only"

                IconContainerComponent={IconContainer}
                getLabelText={(value) => customIcons[value].label}
                highlightSelectedOnly
              />
            </Box>
          </Stepper.Step>

          {/*  ============== STEP TWO ============== */}
          <Stepper.Step
            label="Zweiter Schritt"
            description="Problembehebung"
            allowStepSelect={active > 1}
          >
            <Box>
              <h5>
                Wie einfach haben wir es Ihnen gemacht, Ihr Problem zu lösen?
              </h5>
              <StyledRating
                size="large"
                name="highlight-selected-only"

                IconContainerComponent={IconContainer}
                getLabelText={(value) => customIcons[value].label}
                highlightSelectedOnly
              />
            </Box>
          </Stepper.Step>

          {/*  ============== STEP THREE ============== */}
          <Stepper.Step
            label="Dritter Schritt"
            description="Erfahrung"
            allowStepSelect={active > 2}
          >
            <Box>
              <h5>
                Wie würden Sie die Erfahrung mit unserem Produkt oder unserer
                Dienstleistung bewerten?
              </h5>
              <StyledRating
                size="large"
                name="highlight-selected-only"
                IconContainerComponent={IconContainer}
                getLabelText={(value) => customIcons[value].label}
                highlightSelectedOnly
              />
            </Box>
          </Stepper.Step>

          {/*  ============== STEP FOUR ============== */}
          <Stepper.Step
            label="Letzter Schritt"
            description="Ihre Meinung"
            allowStepSelect={active > 3}
          >
            <Box>
              <h5>
                Was können wir Ihrer Meinung nach tun, um das Erlebnis noch
                unvergesslicher zu machen?
              </h5>
              <form>
                <textarea
                  id="feedback"
                  cols={3}
                  rows={5}
                  placeholder="Dein Feedback..."
                ></textarea>
              </form>
            </Box>
          </Stepper.Step>

          <Stepper.Completed>
            <h5 style={{ textAlign: "center" }}>
              Wir danken Ihnen für Ihr Feedback.
            </h5>
          </Stepper.Completed>
        </Stepper>

        <Group position="center" mt="xl">
          <Button classNames={
            active === 0 || active === 4 ? 'remove' : null
          } variant="default" onClick={prevStep}>
            Zurück
          </Button>
          <Button className={
            active === 4 ? 'remove' : null
          } onClick={nextStep}>Nächster Schritt</Button>
        </Group>
      </Container>
    </Section>
  );
}

export default FeedbackSection;


// ================== STYLED COMPONENT =================
const Section = styled.section`
  top: 120px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const Container = styled.div`
  width: 1000px;
  max-width: 1232px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  row-gap: 2rem;
  padding: 100px 0;
  & form {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    row-gap: 3rem;
  }
  & textarea {
    width: 80%;
    height: 170px;
    font-size: 1rem;
    font-family: inherit;
    padding: 20px 20px;
    outline: none;

    background-color: ${({ theme }) => theme.color.lightGray};
    border-radius: 10px;
    box-shadow: 5px 5px 5px 2px ${({ theme }) => theme.color.lightGray};
    transition: all 0.4s ease;
    border: 2px solid ${({ theme }) => theme.color.secondary2};
    &:hover {
      box-shadow: 5px 5px 10px 5px rgba(0, 0, 0, 0.1);
    }
    &:focus {
      border: 2px solid ${({ theme }) => theme.color.secondary};
    }
  }
  & input {
    padding: 25px 90px;
    font-size: inherit;
    background-color: ${({ theme }) => theme.color.secondary};
    color: ${({ theme }) => theme.color.primary};
    border: 2px solid ${({ theme }) => theme.color.secondary};
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.4s ease;
    &:hover {
      background-color: transparent;
      color: ${({ theme }) => theme.color.secondary};
      border: 2px solid ${({ theme }) => theme.color.secondary};
    }
    &:active {
      transform: scale(0.8);
    }
  }
  & .remove {
    display: none;
  }
  @media ${device.laptop} {
    width: 800px;
  }
  @media ${device.tablet} {
    width: 90%;
  }
`;

const Box = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  & h5 {
    text-align: center;
    width: 85%;
    position: relative;
  }
  @media ${device.mobileL} {
    & h5 {
      width: 100%;
      font-size: 1.3rem;
    }
    & textarea {
      width: 100%;
    }
  }
`;
