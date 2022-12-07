import React from 'react'
import Layout from '../../../components/layout';
import { signOut } from "next-auth/react";
import { Button } from "@mantine/core";
import { unstable_getServerSession } from "next-auth/next";
import { authOptions } from '../../api/auth/[...nextauth]';

const Page = () => {
  return (
    <>
      <Button onClick={() => signOut()} size="md" fullWidth>
        SignOut
      </Button>
    </>
  );
}

export default Page;

// Redirect user if not Authenticated 
export async function getServerSideProps(context) {
  const session = await unstable_getServerSession(context.req, context.res, authOptions)

  if (!session) {
    return {
      redirect: {
        destination: "/admin",
        permanent: false,
      },
    };
  }


  return {
    props: {
      session,
    }
  }
}


Page.getLayout = function getLayout(page) {
  return <Layout>{page}</Layout>;
};