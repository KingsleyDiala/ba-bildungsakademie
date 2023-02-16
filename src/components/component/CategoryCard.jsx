import React from "react";
import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";

const CategoryCard = ({ title, src, text, href }) => {
  return (
    <Container>
      <div>
        <Image
          width={100}
          height={100}
          blurDataURL={src}
          placeholder={"blur"}
          src={src}
          alt='Category icon'
        />
      </div>
      <Link href={href}>
        <h4>{title}</h4>
      </Link>
      <p>{text}</p>
    </Container>
  );
};

export default CategoryCard;

const Container = styled.div`
  background-color: ${({ theme }) => theme.color.lightGray};
  display: flex;
  flex-direction: column;
  width: 300px;
  height: 300px;
  border-radius: 20px;
  align-items: center;
  justify-content: center;
  & h4 {
    font-size: 1.6rem;
    margin-top: 1rem;
    cursor: pointer;
    transition: all 0.4s ease;
    color: ${({ theme }) => theme.color.secondary2};
    &:hover {
      color: ${({ theme }) => theme.color.secondary};
    }
  }
  @media screen and (max-width: 766px) {
    width: 98%;
    & h4 {
      font-size: 1.5rem;
    }
  }
`;
