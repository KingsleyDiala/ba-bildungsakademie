import '../styles/globals.css'
import { ThemeProvider } from 'styled-components'
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
// eslint-disable-next-line
import "swiper/css/bundle";
import CssBaseline from '@mui/material/CssBaseline';
import Head from 'next/head';



// ================== GLOBAL THEME ==============
const theme = {
  color: {
    primary: '#ffffff',
    secondary: '#00062D',
    secondary2: '#26abe2',
    accent1: '#d4f1e8',
    accent2: '#e8f5fd',
    lightGray: '#f7f7f8',
    lightBlue: '#2574fb',
    bottomFooter: '#010315',
  }
}

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline>
        <Head>
          <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/3.5.2/animate.min.css"
          />
        </Head>
          <Component {...pageProps} />
        
      </CssBaseline>
    </ThemeProvider>
  );
}

export default MyApp
