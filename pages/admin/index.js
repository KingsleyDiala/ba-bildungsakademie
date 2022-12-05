
import Layout from "../../components/layout";

export default function Page() {
  return (
    <p>Admin Log in Page</p>
  )
}

Page.getLayout = function getLayout(page) {
  return (
    <Layout>
      {page}
    </Layout>
  )
}