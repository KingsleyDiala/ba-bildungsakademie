import React from 'react'
import Layout from '../../../components/layout';
import styled from 'styled-components';

const Page = () => {
  return (
    <div>Page</div>
  )
}

export default Page;

Page.getLayout = function getLayout(page) {
  return <Layout>{page}</Layout>;
};