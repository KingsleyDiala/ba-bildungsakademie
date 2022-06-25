import React from 'react';
import styled from 'styled-components';
import Image from 'next/image';

const CourseCard = ({ index, category, title, image, alt }) => {
  return (
    <Item key={index}>
      <ImageContainer className='item' >
        <Image  alt={alt} src={image} layout={'fill'} objectFit={'cover'} />
      </ImageContainer>
      <TextContainer>
        <p>{ category }</p>
        <h6> {title} </h6>
      </TextContainer>
    </Item>
  )
}

export default CourseCard;





// ==================== STYLED COMPONENTS ====================
const Item = styled.div`
  height: 340px;
  width: 100%;
  border-radius: 0.3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, .1);
  transition: all .5s ease;
  &:hover {
    box-shadow: 5px 9px 10px 2px rgba(0, 0, 0, .2);
    & .item {
      transform: scale(1.05);
      transition: all .5s ease;
      &::after {
        content: '';
        width: 100%;
        height: 100%;
        background: rgba(6,27,87,.5);
        position: absolute;
        transition: all .4s ease;
      }
    }
  }
`
const ImageContainer = styled.div`
  width: 100%;
  height: 60%;
  background-color: antiquewhite;
  overflow: hidden;
  position: relative;
  transition: all .5s ease;
  cursor: pointer;
  &:active {
    transform: scale(.8);
  }
`
const TextContainer = styled.div`
  width: 100%;
  height: 40%;
  padding: 20px;
  & h6 {
    margin-top: .3rem;
    font-weight: 500;
    font-size: 1.1rem;
    opacity: .7;
    cursor: pointer;
    transition: all .2s ease;
    &:active {
      transform: scale(.8);
    }
    &:hover {
      color: ${({ theme }) => theme.color.secondary2 };
    }
  }
  & p {
    font-size: .9rem;
    font-weight: 400;
    opacity: .7;
    color: ${({ theme }) => theme.color.lightBlue};
    cursor: pointer;
    transition: all .2s ease;
    &:active {
      transform: scale(.8);
    }
    &:hover {
      color: ${({ theme }) => theme.color.secondary2 };
    }
  }
`