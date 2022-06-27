import React from 'react'
import styled from 'styled-components'
import { device } from '../../../public/breakpoints'
import BtnContained from './Btn_Contained'

const DetailBoxes = () => {
  return (
    <Section>
      <Container>
        <LeftContainer>
          <h6> Ausbildungsinhalte</h6>
          <h3> Ausbildungsprogramm </h3>
          <p> Als Mitglied des Presseclubs der Universität Oxford haben wir Zugang zu relevanten Schulungsressourcen, Nachrichten und Artikeln, die ein vielfältiges Klassenzimmer für Sprachschüler bilden. Unsere Lernenden erhalten Zugang zu Online-Aktivitäten in der Sprache, die sie lernen, um ihr Wissen innerhalb und außerhalb des Klassenzimmers zu verbessern und zu verinnerlichen. </p>
        </LeftContainer>
        <RightContainer></RightContainer>
      </Container>
    </Section>
  )
}

export default DetailBoxes