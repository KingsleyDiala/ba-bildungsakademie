import React, { useState } from "react";
import {
  Paper,
  createStyles,
  TextInput,
  PasswordInput,
  Checkbox,
  Button,
  Title,
} from "@mantine/core";
import { signIn } from "next-auth/react";
import { useRouter } from "next/router";
import { unstable_getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]";

const useStyles = createStyles((theme) => ({
  section: {
    width: '100%',
    height: '100%',
  },
  wrapper: {
    minHeight: 900,
    backgroundSize: "cover",
    backgroundImage:
      "url(https://images.unsplash.com/photo-1484242857719-4b9144542727?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1280&q=80)",
  },

  form: {
    borderRight: `1px solid ${
      theme.colorScheme === "dark" ? theme.colors.dark[7] : theme.colors.gray[3]
    }`,
    minHeight: 900,
    maxWidth: 450,
    paddingTop: 80,

    [`@media (max-width: ${theme.breakpoints.sm}px)`]: {
      maxWidth: "100%",
    },
  },

  title: {
    color: theme.colorScheme === "dark" ? theme.white : theme.black,
    fontFamily: `Greycliff CF, ${theme.fontFamily}`,
  },

  logo: {
    color: theme.colorScheme === "dark" ? theme.white : theme.black,
    width: 120,
    display: "block",
    marginLeft: "auto",
    marginRight: "auto",
  },
}));

export default function Page() {
  // Initialize UseRouter
  const router = useRouter();

  // Defining class parent for styling
  const { classes } = useStyles();

  // Stores username and password state for Authentication
  const [authState, setAuthState] = useState({
    username: "",
    password: "",
  });

  // Stores Page state
  const [pageState, setPageState] = useState({
    error: "",
    processing: false,
  });

  // Handling changes to the input
  const handleFieldChange = (e) => {
    setAuthState((old) => ({ ...old, [e.target.id]: e.target.value }));
  };

  // Handles Authentication
  const handleAuth = async () => {
    // Set page error state message to empty & processing to true
    setPageState((old) => ({ ...old, processing: true, error: "" }));

    signIn("credentials", {
      ...authState,
      redirect: false,
    })
      .then((response) => {
        if (response.ok) {
          // Authenticate User
          setPageState((old) => ({ processing: false, error: "" }));
          router.push("/admin/dashboard");
        } else {
          setPageState((old) => ({
            ...old,
            error: response.error,
            processing: false,
          }));
        }
      })
      .catch((error) => {
        console.log(error);
        setPageState((old) => ({
          ...old,
          processing: false,
          error: error.message ?? "Something went wrong",
        }));
      });
  };

  return (
    <section className={classes.section}>
      <div className={classes.wrapper}>
        <Paper className={classes.form} radius={0} p={30}>
          <Title
            order={2}
            className={classes.title}
            align="center"
            mt="md"
            mb={50}
          >
            Welcome back. Sign in to continue!
          </Title>

          <TextInput
            id="username"
            label="Enter username"
            placeholder="Your username"
            size="md"
            onChange={handleFieldChange}
            value={authState.username}
          />
          <PasswordInput
            id="password"
            onChange={handleFieldChange}
            label="Password"
            placeholder="Your password"
            mt="md"
            size="md"
            value={authState.password}
            error={pageState.error}
          />
          <Checkbox label="Keep me logged in" mt="xl" size="md" />
          <Button
            disabled={pageState.processing}
            onClick={handleAuth}
            fullWidth
            mt="xl"
            size="md"
          >
            Login
          </Button>
        </Paper>
      </div>
    </section>
  );
}

// Redirect user if Authenticated 
export async function getServerSideProps(context) {
  const session = await unstable_getServerSession(context.req, context.res, authOptions)

  if (session) {
    return {
      redirect: {
        destination: "/admin/dashboard",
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
  return <>{page}</>;
};
